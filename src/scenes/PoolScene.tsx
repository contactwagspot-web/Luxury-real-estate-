import * as THREE from 'three';

interface PoolSceneProps {
  externalScene?: THREE.Group | null;
}

/**
 * Infinity Pool & Garden Lighting Rig for imported GLB exterior terraces.
 */
export function PoolScene({ externalScene }: PoolSceneProps) {
  if (!externalScene) {
    return null;
  }

  return (
    <group name="pool-terrace-glb-rig" position={[0, 2.5, -34]}>
      <pointLight color="#e6b66d" intensity={7} distance={26} decay={1.7} />
    </group>
  );
}
