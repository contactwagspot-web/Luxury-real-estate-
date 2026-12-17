import * as THREE from 'three';

interface LivingRoomSceneProps {
  externalScene?: THREE.Group | null;
}

/**
 * Living Room Lighting Rig for imported GLB estate interiors.
 */
export function LivingRoomScene({ externalScene }: LivingRoomSceneProps) {
  if (!externalScene) {
    return null;
  }

  return (
    <group name="living-room-glb-rig" position={[0, 3.8, -4]}>
      <pointLight color="#ffe2b5" intensity={8} distance={24} decay={1.8} />
    </group>
  );
}
