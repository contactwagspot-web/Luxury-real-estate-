
import { useEffect, useRef, useState } from 'react';
import { CAMERA_KEYFRAMES } from '../animation/cameraKeyframes';
import { clamp01, computeStageLayers } from '../utils/cameraMath';
import type { ScrollStateRefValue } from '../hooks/useScrollProgress';

import mansionVideoUrl from '../../Create_an_ultra-photorealistic_cinematic_walkthrough_eacfb3a0.mp4';

interface PhotorealStageProps {
  scrollStateRef: React.MutableRefObject<ScrollStateRefValue>;
  isMobilePortrait: boolean;
  reducedMotion: boolean;
  syncFallbackProgress?: boolean;
}

export function PhotorealStage({
  scrollStateRef,
  isMobilePortrait,
  reducedMotion,
  syncFallbackProgress = false,
}: PhotorealStageProps) {
  const layerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const imgRefs = useRef<Array<HTMLImageElement | null>>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const preloaded: HTMLImageElement[] = [];

    const timer = window.setTimeout(() => {
      for (let i = 1; i < CAMERA_KEYFRAMES.length; i++) {
        const preloadImg = new Image();
        preloadImg.referrerPolicy = 'no-referrer';
        preloadImg.src = CAMERA_KEYFRAMES[i].imageSrc;
        preloaded.push(preloadImg);
      }
    }, 150);

    return () => {
      window.clearTimeout(timer);
      preloaded.length = 0;
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastAppliedProgress = -1;
    let visualProgress = clamp01(scrollStateRef.current.targetProgress);
    let lastTime = performance.now();

    const updateStage = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const targetP = clamp01(scrollStateRef.current.targetProgress);

      if (reducedMotion) {
        visualProgress = targetP;
      } else {
        const dampFactor = 1 - Math.exp(-8.5 * dt);
        visualProgress += (targetP - visualProgress) * dampFactor;

        if (Math.abs(targetP - visualProgress) < 0.0002) {
          visualProgress = targetP;
        }
      }

      if (syncFallbackProgress) {
        scrollStateRef.current.progress = visualProgress;
      }

      // Scroll-controlled video playback through frame seeking.
      const video = videoRef.current;

      if (
        videoReady &&
        !videoFailed &&
        video &&
        Number.isFinite(video.duration) &&
        video.duration > 0
      ) {
        const targetTime = visualProgress * video.duration;

        if (Math.abs(video.currentTime - targetTime) > 0.04) {
          video.currentTime = Math.min(targetTime, video.duration);
        }
      }

      // Keep the original image experience visible until the video is ready.
      const showImages = !videoReady || videoFailed;

      if (
        showImages &&
        (Math.abs(visualProgress - lastAppliedProgress) > 0.00025 ||
          lastAppliedProgress < 0)
      ) {
        lastAppliedProgress = visualProgress;

        const layers = computeStageLayers(
          CAMERA_KEYFRAMES,
          visualProgress,
          reducedMotion,
        );

        for (let i = 0; i < layers.length; i++) {
          const state = layers[i];
          const layer = layerRefs.current[i];
          const img = imgRefs.current[i];

          if (!layer || !img) continue;

          layer.style.opacity = state.opacity.toFixed(4);
          layer.style.visibility = state.visible ? 'visible' : 'hidden';

          img.style.transform = `translate3d(${state.panX.toFixed(3)}%, ${state.panY.toFixed(3)}%, 0) scale3d(${state.scale.toFixed(4)}, ${state.scale.toFixed(4)}, 1)`;
        }
      }

      rafId = window.requestAnimationFrame(updateStage);
    };

    rafId = window.requestAnimationFrame(updateStage);

    return () => window.cancelAnimationFrame(rafId);
  }, [
    scrollStateRef,
    reducedMotion,
    syncFallbackProgress,
    videoReady,
    videoFailed,
  ]);

  const showImages = !videoReady || videoFailed;

  return (
    <div
      data-testid="photoreal-architectural-stage"
      className="absolute inset-0 z-10 overflow-hidden bg-[#0B0C0E]"
    >
      {/* Original cinematic image chapters and fallback */}
      {showImages &&
        CAMERA_KEYFRAMES.map((kf, idx) => {
          const hasFailed = Boolean(failedImages[kf.id]);

          return (
            <div
              key={kf.id}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              style={{
                opacity: idx === 0 ? 1 : 0,
                visibility: idx === 0 ? 'visible' : 'hidden',
              }}
              className="absolute inset-0 w-full h-full"
            >
              {!hasFailed ? (
                <img
                  ref={(el) => {
                    imgRefs.current[idx] = el;
                  }}
                  src={kf.imageSrc}
                  alt={`${kf.title} — ${kf.subtitle}`}
                  referrerPolicy="no-referrer"
                  decoding="async"
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [kf.id]: true,
                    }))
                  }
                  style={{
                    objectPosition: isMobilePortrait
                      ? kf.focalPointMobile
                      : '50% 50%',
                    transform: reducedMotion
                      ? 'translate3d(0, 0, 0) scale3d(1, 1, 1)'
                      : `translate3d(${kf.motion.panXFrom}%, ${kf.motion.panYFrom}%, 0) scale3d(${kf.motion.scaleFrom}, ${kf.motion.scaleFrom}, 1)`,
                  }}
                  className="w-full h-full object-cover will-change-transform select-none"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0E1525] via-[#14171F] to-[#0B0C0E] flex items-center justify-center p-10">
                  <span className="font-editorial text-2xl text-[#F4EFE6]/70">
                    {kf.title}
                  </span>
                </div>
              )}
            </div>
          );
        })}

      {/* Mansion video controlled by page scrolling */}
      {!videoFailed && (
        <video
          ref={videoRef}
          src={mansionVideoUrl}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onLoadedMetadata={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 z-[2] w-full h-full object-cover"
          style={{
            opacity: videoReady ? 1 : 0,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Cinematic contrast overlays */}
      <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-[#0B0C0E]/82 via-[#0B0C0E]/12 to-[#0B0C0E]/55" />

      <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-r from-[#0B0C0E]/72 via-[#0B0C0E]/20 to-transparent md:w-3/4" />
    </div>
  );
}
