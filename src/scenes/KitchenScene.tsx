import * as THREE from 'three';

interface KitchenSceneProps {
  externalScene?: THREE.Group | null;
}

/**
 * Culinary Atelier Lighting Rig for imported GLB kitchen interiors.
 */
export function KitchenScene({ externalScene }: KitchenSceneProps) {
  if (!externalScene) {
    return null;
  }

  return (
    <group name="kitchen-glb-rig" position={[0, 3.2, -26]}>
      <pointLight color="#ffe3b8" intensity={6.5} distance={18} decay={1.8} />
    </group>
  );
}
