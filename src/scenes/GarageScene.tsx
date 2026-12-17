import * as THREE from 'three';

interface GarageSceneProps {
  externalScene?: THREE.Group | null;
}

/**
 * Luxury Collector's Garage Lighting Rig for imported GLB vehicles and pavilion.
 */
export function GarageScene({ externalScene }: GarageSceneProps) {
  if (!externalScene) {
    return null;
  }

  return (
    <group name="garage-glb-rig" position={[0, 3.5, -12]}>
      <pointLight color="#ffe6c4" intensity={6.5} distance={20} decay={1.8} />
    </group>
  );
}
