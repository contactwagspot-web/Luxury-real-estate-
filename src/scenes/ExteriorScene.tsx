import * as THREE from 'three';

interface ExteriorSceneProps {
  externalScene?: THREE.Group | null;
  enableShadows: boolean;
}

/**
 * Exterior & Driveway Scene Controller.
 * Prepares exterior atmospheric directional/sky fill framing for the
 * external photorealistic GLB mansion when imported.
 */
export function ExteriorScene({
  externalScene,
  enableShadows,
}: ExteriorSceneProps) {
  if (!externalScene) {
    return null;
  }

  return (
    <group name="exterior-glb-lighting">
      <directionalLight
        position={[18, 16, 28]}
        intensity={0.45}
        color="#ffe2b5"
        castShadow={enableShadows}
      />
    </group>
  );
}
