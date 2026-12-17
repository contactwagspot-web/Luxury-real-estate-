import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CAMERA_KEYFRAMES } from '../animation/cameraKeyframes';
import { interpolateCameraState } from '../utils/cameraMath';
import type { ScrollStateRefValue } from '../hooks/useScrollProgress';

interface CameraControllerProps {
  scrollStateRef: React.MutableRefObject<ScrollStateRefValue>;
  isMobilePortrait: boolean;
  reducedMotion: boolean;
  isSoftwareGl: boolean;
}

const _desiredPos = new THREE.Vector3();
const _desiredTarget = new THREE.Vector3();
const _currentTarget = new THREE.Vector3(0, 3.2, 0);
const _initialized = { done: false };

export function CameraController({
  scrollStateRef,
  isMobilePortrait,
  reducedMotion,
  isSoftwareGl,
}: CameraControllerProps) {
  const { camera, invalidate } = useThree();
  const initializedRef = useRef(false);
  const settleTimerRef = useRef<number>(0);

  // Snap camera cleanly on mount or orientation switch
  useEffect(() => {
    const initial = interpolateCameraState(
      CAMERA_KEYFRAMES,
      scrollStateRef.current.progress,
      isMobilePortrait,
    );
    camera.position.set(
      initial.position.x,
      initial.position.y,
      initial.position.z,
    );
    _currentTarget.set(initial.target.x, initial.target.y, initial.target.z);
    camera.lookAt(_currentTarget);

    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = initial.fov;
      camera.updateProjectionMatrix();
    }
    initializedRef.current = true;
    _initialized.done = true;
    invalidate();
  }, [camera, isMobilePortrait, scrollStateRef, invalidate]);

  useEffect(() => {
    return () => {
      if (settleTimerRef.current) {
        window.clearTimeout(settleTimerRef.current);
      }
    };
  }, []);

  useFrame((_, delta) => {
    const targetP = scrollStateRef.current.targetProgress;
    const dt = Math.min(delta, 0.05);

    if (reducedMotion || isSoftwareGl) {
      scrollStateRef.current.progress = targetP;
    } else {
      scrollStateRef.current.progress = THREE.MathUtils.damp(
        scrollStateRef.current.progress,
        targetP,
        7.5,
        dt,
      );
    }

    const state = interpolateCameraState(
      CAMERA_KEYFRAMES,
      scrollStateRef.current.progress,
      isMobilePortrait,
    );

    scrollStateRef.current.doorOpenFactor = state.doorOpenFactor;

    _desiredPos.set(state.position.x, state.position.y, state.position.z);
    _desiredTarget.set(state.target.x, state.target.y, state.target.z);

    if (reducedMotion || isSoftwareGl) {
      camera.position.copy(_desiredPos);
      _currentTarget.copy(_desiredTarget);
    } else {
      const factor = 1 - Math.exp(-7.2 * dt);
      camera.position.lerp(_desiredPos, factor);
      _currentTarget.lerp(_desiredTarget, factor);
    }

    camera.lookAt(_currentTarget);

    if (camera instanceof THREE.PerspectiveCamera) {
      const nextFov =
        reducedMotion || isSoftwareGl
          ? state.fov
          : THREE.MathUtils.damp(camera.fov, state.fov, 6.5, dt);
      if (Math.abs(camera.fov - nextFov) > 0.01) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
    }

    // Keep damping until settled on demand-rendered modes
    if (!isSoftwareGl && !reducedMotion) {
      const posDelta = camera.position.distanceToSquared(_desiredPos);
      const progDelta = Math.abs(scrollStateRef.current.progress - targetP);
      if (posDelta > 0.0005 || progDelta > 0.0005) {
        invalidate();
      }
    }
  });

  return null;
}
