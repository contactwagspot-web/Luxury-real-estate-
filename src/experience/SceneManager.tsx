import { lazy, Suspense, useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CAMERA_KEYFRAMES } from '../animation/cameraKeyframes';
import { interpolateCameraState } from '../utils/cameraMath';
import type { ScrollStateRefValue } from '../hooks/useScrollProgress';
import type { LoadedMansionAsset } from './MansionAssetLoader';
import { ExteriorScene } from '../scenes/ExteriorScene';
import { EntranceScene } from '../scenes/EntranceScene';
import { LivingRoomScene } from '../scenes/LivingRoomScene';
import { PoolScene } from '../scenes/PoolScene';

// Lazy-load secondary interior & garage scene controllers
const GarageScene = lazy(() =>
  import('../scenes/GarageScene').then((m) => ({ default: m.GarageScene })),
);
const BedroomScene = lazy(() =>
  import('../scenes/BedroomScene').then((m) => ({ default: m.BedroomScene })),
);
const KitchenScene = lazy(() =>
  import('../scenes/KitchenScene').then((m) => ({ default: m.KitchenScene })),
);

interface SceneManagerProps {
  scrollStateRef: React.MutableRefObject<ScrollStateRefValue>;
  loadedAsset: LoadedMansionAsset | null;
  isMobile: boolean;
  isMobilePortrait: boolean;
  isSoftwareGl: boolean;
}

const _fogColor = new THREE.Color();
const _keyColor = new THREE.Color();
const _fillColor = new THREE.Color();

export function SceneManager({
  scrollStateRef,
  loadedAsset,
  isMobile,
  isMobilePortrait,
  isSoftwareGl,
}: SceneManagerProps) {
  const { gl, scene } = useThree();

  const doorProgressRef = useRef(0);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);

  const enableShadows = !isMobile && !isSoftwareGl;

  // RoomEnvironment PMREM studio reflections + horizon-matched fog
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.background = new THREE.Color('#0b0e14');
    scene.fog = new THREE.FogExp2('#0b0e14', 0.01);

    return () => {
      scene.environment = null;
      envTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  useFrame(() => {
    const state = interpolateCameraState(
      CAMERA_KEYFRAMES,
      scrollStateRef.current.progress,
      isMobilePortrait,
    );
    doorProgressRef.current = state.doorOpenFactor;

    const { lighting } = state;

    if (scene.fog instanceof THREE.FogExp2) {
      _fogColor.set(lighting.fogColor);
      scene.fog.color.copy(_fogColor);
      scene.fog.density = lighting.fogDensity;
      if (scene.background instanceof THREE.Color) {
        scene.background.copy(_fogColor);
      }
    }

    if (keyLightRef.current) {
      _keyColor.set(lighting.keyColor);
      keyLightRef.current.color.copy(_keyColor);
      keyLightRef.current.intensity = lighting.keyIntensity;
      keyLightRef.current.position.set(
        lighting.keyPosition.x,
        lighting.keyPosition.y,
        lighting.keyPosition.z,
      );
    }

    if (hemiLightRef.current) {
      _fillColor.set(lighting.fillColor);
      hemiLightRef.current.color.copy(_fillColor);
      hemiLightRef.current.intensity = lighting.ambientIntensity;
    }

    gl.toneMappingExposure = lighting.exposure;
  });

  const externalScene = loadedAsset?.scene ?? null;

  return (
    <>
      <hemisphereLight
        ref={hemiLightRef}
        args={['#1a2744', '#0b0c0e', 0.48]}
        position={[0, 50, 0]}
      />

      <directionalLight
        ref={keyLightRef}
        position={[24, 22, 24]}
        intensity={1.5}
        color="#f5d7a8"
        castShadow={enableShadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={110}
        shadow-camera-left={-35}
        shadow-camera-right={35}
        shadow-camera-top={35}
        shadow-camera-bottom={-35}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />

      {/* External Photorealistic GLB Estate when supplied */}
      {externalScene && <primitive object={externalScene} />}

      {/* Asset-Ready Scene Zone & Door Controllers (zero procedural cube geometry) */}
      <ExteriorScene
        externalScene={externalScene}
        enableShadows={enableShadows}
      />
      <EntranceScene
        doorProgressRef={doorProgressRef}
        externalDoorLeft={loadedAsset?.doorLeft}
        externalDoorRight={loadedAsset?.doorRight}
      />
      <LivingRoomScene externalScene={externalScene} />
      <PoolScene externalScene={externalScene} />
      <Suspense fallback={null}>
        <GarageScene externalScene={externalScene} />
        <BedroomScene externalScene={externalScene} />
        <KitchenScene externalScene={externalScene} />
      </Suspense>
    </>
  );
}
