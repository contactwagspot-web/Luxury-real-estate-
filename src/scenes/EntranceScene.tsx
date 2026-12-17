import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface EntranceSceneProps {
  doorProgressRef: React.MutableRefObject<number>;
  externalDoorLeft?: THREE.Object3D | null;
  externalDoorRight?: THREE.Object3D | null;
}

/**
 * Entrance Threshold Controller.
 * Smoothly rotates imported GLB pivot doors (`EntranceDoorLeft` / `EntranceDoorRight`)
 * based on scroll progress when a real mansion GLB is loaded.
 */
export function EntranceScene({
  doorProgressRef,
  externalDoorLeft,
  externalDoorRight,
}: EntranceSceneProps) {
  const currentAngleRef = useRef(0);

  useFrame((_, delta) => {
    if (!externalDoorLeft && !externalDoorRight) return;

    const targetOpen = doorProgressRef.current;
    const targetAngle = targetOpen * (Math.PI * 0.44);
    currentAngleRef.current = THREE.MathUtils.damp(
      currentAngleRef.current,
      targetAngle,
      6.5,
      Math.min(delta, 0.05),
    );

    if (externalDoorLeft) {
      externalDoorLeft.rotation.y = -currentAngleRef.current;
    }
    if (externalDoorRight) {
      externalDoorRight.rotation.y = currentAngleRef.current;
    }
  });

  return null;
}
