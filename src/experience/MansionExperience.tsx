import { useCallback, useEffect, useRef, useState } from 'react';
import { MansionAssetLoader, type LoadedMansionAsset } from './MansionAssetLoader';
import { MansionScene } from './MansionScene';
import {
  ScrollCameraTimeline,
  scrollToJourneyProgress,
} from '../animation/ScrollCameraTimeline';
import { useDeviceProfile } from '../hooks/useDeviceProfile';
import {
  useScrollHudState,
  type ScrollStateRefValue,
} from '../hooks/useScrollProgress';
import { LoadingScreen } from '../components/LoadingScreen';
import { HeaderNav } from '../components/HeaderNav';
import { PhotorealStage } from '../components/PhotorealStage';
import { SceneOverlay } from '../components/SceneOverlay';
import { MobileExperience } from '../components/MobileExperience';
import { WebGLFallback } from '../components/WebGLFallback';
import { PropertyDetails } from '../components/PropertyDetails';
import { EnquirySection } from '../components/EnquirySection';

interface MansionExperienceProps {
  /** Optional future external GLB estate asset URL */
  mansionModelUrl?: string;
}

export function MansionExperience({ mansionModelUrl }: MansionExperienceProps) {
  const device = useDeviceProfile();

  const [reducedMotionOverride, setReducedMotionOverride] = useState<boolean | null>(null);
  const reducedMotion = reducedMotionOverride ?? device.prefersReducedMotion;

  const [autostart] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  });

  const [loadProgress, setLoadProgress] = useState(autostart ? 100 : 0);
  const [loadStage, setLoadStage] = useState(
    autostart ? 'Estate Environment Ready' : 'Initializing Architectural Pipeline',
  );
  const [isReady, setIsReady] = useState(autostart);
  const [loadedAsset, setLoadedAsset] = useState<LoadedMansionAsset | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const journeyContainerRef = useRef<HTMLDivElement>(null);
  const invalidateFnRef = useRef<(() => void) | null>(null);

  const scrollStateRef = useRef<ScrollStateRefValue>({
    progress: 0,
    targetProgress: 0,
    doorOpenFactor: 0,
  });

  const hudState = useScrollHudState(scrollStateRef);

  const handleInvalidateScene = useCallback(() => {
    invalidateFnRef.current?.();
  }, []);

  const handleInvalidateReady = useCallback((fn: () => void) => {
    invalidateFnRef.current = fn;
    fn();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const loader = new MansionAssetLoader();
    let activeAsset: LoadedMansionAsset | null = null;

    loader
      .load({
        modelUrl: mansionModelUrl,
        signal: controller.signal,
        onProgress: (pct, label) => {
          if (!autostart) {
            setLoadProgress(pct);
            setLoadStage(label);
          }
        },
      })
      .then((asset) => {
        if (controller.signal.aborted) {
          asset.dispose();
          return;
        }
        activeAsset = asset;
        setLoadedAsset(asset);
        setLoadProgress(100);
        setLoadStage('Estate Environment Ready');
        window.setTimeout(() => setIsReady(true), autostart ? 0 : 280);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setLoadProgress(100);
        setLoadStage('Architectural Presentation Ready');
        setIsReady(true);
      });

    return () => {
      controller.abort();
      activeAsset?.dispose();
      loader.disposeLoader();
    };
  }, [mansionModelUrl, autostart]);

  const handleSelectProgress = useCallback(
    (progress: number) => {
      scrollToJourneyProgress(journeyContainerRef.current, progress, reducedMotion);
    },
    [reducedMotion],
  );

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (sectionId === 'journey') {
        scrollToJourneyProgress(journeyContainerRef.current, 0, reducedMotion);
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion],
  );

  const useFallback = !device.webglSupported || contextLost;
  const isPlaceholderStage = !loadedAsset || loadedAsset.isPlaceholderStage;

  return (
    <div
      data-scene={hudState.activeScene.id}
      data-ready={isReady ? 'true' : 'false'}
      className="min-h-screen bg-[#0B0C0E] text-[#F4EFE6]"
    >
      <LoadingScreen
        progress={loadProgress}
        stageLabel={loadStage}
        isComplete={isReady}
      />

      <HeaderNav onNavigateSection={handleNavigateSection} />

      <main>
        <section
          id="journey"
          aria-label="Cinematic Architectural Walkthrough"
          ref={journeyContainerRef}
          className="relative w-full h-[640vh] md:h-[740vh] touch-pan-y"
        >
          {/* Sticky Full-Viewport Architectural Stage */}
          <div className="sticky top-0 left-0 w-full h-[100dvh] overflow-hidden bg-[#0B0C0E]">
            {/* Asset-Ready R3F 3D Canvas (renders imported GLB mansion when supplied) */}
            {useFallback ? (
              !isPlaceholderStage && (
                <WebGLFallback
                  activeSceneId={hudState.activeScene.id}
                  reason={
                    contextLost
                      ? 'WebGL context temporarily suspended'
                      : 'WebGL unavailable on this device'
                  }
                />
              )
            ) : (
              <MansionScene
                scrollStateRef={scrollStateRef}
                loadedAsset={loadedAsset}
                isMobile={device.isMobile}
                isMobilePortrait={device.isMobile && device.isPortrait}
                isSoftwareGl={device.isSoftwareGl}
                reducedMotion={reducedMotion}
                onContextLost={() => setContextLost(true)}
                onContextRestored={() => setContextLost(false)}
                onInvalidateReady={handleInvalidateReady}
              />
            )}

            {/* Photorealistic Architectural Presentation Layer (works with or without WebGL) */}
            {isPlaceholderStage && (
              <PhotorealStage
                scrollStateRef={scrollStateRef}
                isMobilePortrait={device.isMobile && device.isPortrait}
                reducedMotion={reducedMotion}
                syncFallbackProgress={useFallback || device.isSoftwareGl}
              />
            )}

            <SceneOverlay
              activeScene={hudState.activeScene}
              progress={hudState.progress}
              doorOpenFactor={hudState.doorOpenFactor}
              isPlaceholderStage={isPlaceholderStage}
              reducedMotion={reducedMotion}
              onToggleReducedMotion={() =>
                setReducedMotionOverride((prev) => !(prev ?? device.prefersReducedMotion))
              }
              onSelectProgress={handleSelectProgress}
              onScrollToDetails={() => handleNavigateSection('architecture')}
            />

            <MobileExperience
              activeScene={hudState.activeScene}
              progress={hudState.progress}
              reducedMotion={reducedMotion}
              onToggleReducedMotion={() =>
                setReducedMotionOverride((prev) => !(prev ?? device.prefersReducedMotion))
              }
              onSelectProgress={handleSelectProgress}
            />
          </div>

          <ScrollCameraTimeline
            triggerRef={journeyContainerRef}
            scrollStateRef={scrollStateRef}
            onInvalidateScene={handleInvalidateScene}
            reducedMotion={reducedMotion}
          />
        </section>

        <PropertyDetails />

        <EnquirySection
          onReturnToTop={() => handleNavigateSection('journey')}
        />
      </main>
    </div>
  );
}
