import * as THREE from 'three';

interface BedroomSceneProps {
  externalScene?: THREE.Group | null;
}

/**
 * Private Suite & Screening Hall Lighting Rig for imported GLB estate interiors.
 */
export function BedroomScene({ externalScene }: BedroomSceneProps) {
  if (!externalScene) {
    return null;
  }

  return (
    <group name="private-suite-glb-rig" position={[0, 3.4, -20]}>
      <pointLight color="#ffdcb0" intensity={6} distance={18} decay={1.8} />
    </group>
  );
}
