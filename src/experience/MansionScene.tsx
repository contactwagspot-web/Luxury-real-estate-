import { useEffect, useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { ScrollStateRefValue } from '../hooks/useScrollProgress';
import type { LoadedMansionAsset } from './MansionAssetLoader';
import { CameraController } from './CameraController';
import { SceneManager } from './SceneManager';

interface MansionSceneProps {
  scrollStateRef: React.MutableRefObject<ScrollStateRefValue>;
  loadedAsset: LoadedMansionAsset | null;
  isMobile: boolean;
  isMobilePortrait: boolean;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
  onContextLost: () => void;
  onContextRestored: () => void;
  onInvalidateReady?: (invalidateFn: () => void) => void;
}

function InvalidateBridge({
  onReady,
}: {
  onReady?: (invalidateFn: () => void) => void;
}) {
  const { invalidate } = useThree();
  useEffect(() => {
    onReady?.(invalidate);
  }, [invalidate, onReady]);
  return null;
}

export function MansionScene({
  scrollStateRef,
  loadedAsset,
  isMobile,
  isMobilePortrait,
  isSoftwareGl,
  reducedMotion,
  onContextLost,
  onContextRestored,
  onInvalidateReady,
}: MansionSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasElRef.current;
    if (!canvas) return;

    const handleLost = (e: Event) => {
      e.preventDefault();
      onContextLost();
    };
    const handleRestored = () => {
      onContextRestored();
    };

    canvas.addEventListener('webglcontextlost', handleLost);
    canvas.addEventListener('webglcontextrestored', handleRestored);

    return () => {
      canvas.removeEventListener('webglcontextlost', handleLost);
      canvas.removeEventListener('webglcontextrestored', handleRestored);
    };
  }, [onContextLost, onContextRestored]);

  const frameloop = isSoftwareGl || reducedMotion ? 'demand' : 'always';
  const dpr: number | [number, number] = isSoftwareGl
    ? 1
    : isMobile
      ? [1, 1.5]
      : [1, 2];

  return (
    <div
      ref={containerRef}
      data-testid="mansion-canvas-container"
      className="w-full h-full relative"
    >
      <Canvas
        frameloop={frameloop}
        dpr={dpr}
        shadows={!isMobile && !isSoftwareGl ? 'soft' : false}
        camera={{ fov: isMobilePortrait ? 54 : 42, near: 0.2, far: 260 }}
        gl={{
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        onCreated={({ gl }) => {
          canvasElRef.current = gl.domElement;
        }}
      >
        <InvalidateBridge onReady={onInvalidateReady} />
        <CameraController
          scrollStateRef={scrollStateRef}
          isMobilePortrait={isMobilePortrait}
          reducedMotion={reducedMotion}
          isSoftwareGl={isSoftwareGl}
        />
        <SceneManager
          scrollStateRef={scrollStateRef}
          loadedAsset={loadedAsset}
          isMobile={isMobile}
          isMobilePortrait={isMobilePortrait}
          isSoftwareGl={isSoftwareGl}
        />
      </Canvas>
    </div>
  );
}
