import { useEffect, useState } from 'react';
import { CAMERA_KEYFRAMES } from '../animation/cameraKeyframes';
import { getSceneAtProgress, type CameraKeyframe } from '../utils/cameraMath';

export interface ScrollHudState {
  progress: number;
  activeScene: CameraKeyframe;
  doorOpenFactor: number;
}

export interface ScrollStateRefValue {
  progress: number;
  targetProgress: number;
  doorOpenFactor: number;
}

/**
 * Throttles React HUD updates from the mutable scroll ref to <= 12Hz so
 * scroll-driven 3D rendering never triggers 60Hz React re-renders.
 */
export function useScrollHudState(
  scrollRef: React.MutableRefObject<ScrollStateRefValue>,
): ScrollHudState {
  const [hudState, setHudState] = useState<ScrollHudState>(() => ({
    progress: scrollRef.current.progress,
    activeScene: getSceneAtProgress(CAMERA_KEYFRAMES, scrollRef.current.progress),
    doorOpenFactor: scrollRef.current.doorOpenFactor,
  }));

  useEffect(() => {
    let lastCommitted = -1;
    let timerId = 0;

    const poll = () => {
      const currentP = scrollRef.current.progress;
      const currentDoor = scrollRef.current.doorOpenFactor;
      if (Math.abs(currentP - lastCommitted) > 0.0015) {
        lastCommitted = currentP;
        setHudState({
          progress: currentP,
          activeScene: getSceneAtProgress(CAMERA_KEYFRAMES, currentP),
          doorOpenFactor: currentDoor,
        });
      }
      timerId = window.setTimeout(poll, 85);
    };

    timerId = window.setTimeout(poll, 85);
    return () => window.clearTimeout(timerId);
  }, [scrollRef]);

  return hudState;
}
