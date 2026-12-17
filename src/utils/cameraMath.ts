export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

export interface CameraPose {
  position: Vec3Tuple;
  target: Vec3Tuple;
  fov: number;
}

export interface LightingMood {
  ambientIntensity: number;
  keyColor: string;
  keyIntensity: number;
  keyPosition: Vec3Tuple;
  fillColor: string;
  fogColor: string;
  fogDensity: number;
  warmAccentIntensity: number;
  exposure: number;
}

export type SceneId =
  | 'hero'
  | 'entrance'
  | 'living-room'
  | 'garage'
  | 'master-bedroom'
  | 'luxury-kitchen'
  | 'infinity-pool';

export interface StageMotionPreset {
  scaleFrom: number;
  scaleTo: number;
  panXFrom: number; // percentage (-1.6 to 1.6)
  panXTo: number;
  panYFrom: number; // percentage (-1.2 to 1.2)
  panYTo: number;
}

export interface CameraKeyframe {
  id: SceneId;
  chapterNumber: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  progress: number; // 0 to 1
  imageSrc: string;
  focalPointMobile: string;
  motion: StageMotionPreset;
  desktop: CameraPose;
  mobile: CameraPose;
  lighting: LightingMood;
}

export interface StageLayerState {
  id: SceneId;
  opacity: number;
  scale: number;
  panX: number;
  panY: number;
  visible: boolean;
}

export interface InterpolatedCameraState {
  position: Vec3Tuple;
  target: Vec3Tuple;
  fov: number;
  lighting: LightingMood;
  activeKeyframe: CameraKeyframe;
  nextKeyframe: CameraKeyframe;
  localProgress: number;
  doorOpenFactor: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

export function lerpVec3(a: Vec3Tuple, b: Vec3Tuple, t: number): Vec3Tuple {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    z: lerp(a.z, b.z, t),
  };
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return [255, 255, 255];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function lerpHexColor(hexA: string, hexB: string, t: number): string {
  const c = clamp01(t);
  const [r1, g1, b1] = parseHexRgb(hexA);
  const [r2, g2, b2] = parseHexRgb(hexB);
  const r = Math.round(lerp(r1, r2, c));
  const g = Math.round(lerp(g1, g2, c));
  const b = Math.round(lerp(b1, b2, c));
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/**
 * Computes the entrance door open factor (0 = closed, 1 = fully open)
 * around the entrance threshold chapter (scroll ~0.08 to ~0.24) for GLB door nodes.
 */
export function getEntranceDoorProgress(scrollProgress: number): number {
  const p = clamp01(scrollProgress);
  if (p <= 0.08) return 0;
  if (p >= 0.24) return 0;
  if (p < 0.14) {
    return smoothstep((p - 0.08) / (0.14 - 0.08));
  }
  if (p <= 0.18) {
    return 1;
  }
  return 1 - smoothstep((p - 0.18) / (0.24 - 0.18));
}

export function getSceneAtProgress(
  keyframes: readonly CameraKeyframe[],
  scrollProgress: number,
): CameraKeyframe {
  if (keyframes.length === 0) {
    throw new Error('Camera keyframes array cannot be empty');
  }
  const p = clamp01(scrollProgress);
  let active = keyframes[0];
  for (let i = 0; i < keyframes.length; i++) {
    const current = keyframes[i];
    const next = keyframes[i + 1];
    if (!next) {
      active = current;
      break;
    }
    const midpoint = (current.progress + next.progress) / 2;
    if (p <= midpoint) {
      active = current;
      break;
    }
    active = next;
  }
  return active;
}

export function interpolateCameraState(
  keyframes: readonly CameraKeyframe[],
  scrollProgress: number,
  isMobilePortrait: boolean,
): InterpolatedCameraState {
  if (keyframes.length === 0) {
    throw new Error('Camera keyframes array cannot be empty');
  }

  const p = clamp01(scrollProgress);
  let startIdx = 0;
  for (let i = 0; i < keyframes.length - 1; i++) {
    if (p >= keyframes[i].progress) {
      startIdx = i;
    }
  }
  const endIdx = Math.min(startIdx + 1, keyframes.length - 1);
  const startKf = keyframes[startIdx];
  const endKf = keyframes[endIdx];

  const span = endKf.progress - startKf.progress;
  const rawT = span > 0 ? clamp01((p - startKf.progress) / span) : 0;
  const easedT = smoothstep(rawT);

  const poseA = isMobilePortrait ? startKf.mobile : startKf.desktop;
  const poseB = isMobilePortrait ? endKf.mobile : endKf.desktop;

  const position = lerpVec3(poseA.position, poseB.position, easedT);
  const target = lerpVec3(poseA.target, poseB.target, easedT);
  const fov = lerp(poseA.fov, poseB.fov, easedT);

  const lighting: LightingMood = {
    ambientIntensity: lerp(
      startKf.lighting.ambientIntensity,
      endKf.lighting.ambientIntensity,
      easedT,
    ),
    keyColor: lerpHexColor(
      startKf.lighting.keyColor,
      endKf.lighting.keyColor,
      easedT,
    ),
    keyIntensity: lerp(
      startKf.lighting.keyIntensity,
      endKf.lighting.keyIntensity,
      easedT,
    ),
    keyPosition: lerpVec3(
      startKf.lighting.keyPosition,
      endKf.lighting.keyPosition,
      easedT,
    ),
    fillColor: lerpHexColor(
      startKf.lighting.fillColor,
      endKf.lighting.fillColor,
      easedT,
    ),
    fogColor: lerpHexColor(
      startKf.lighting.fogColor,
      endKf.lighting.fogColor,
      easedT,
    ),
    fogDensity: lerp(
      startKf.lighting.fogDensity,
      endKf.lighting.fogDensity,
      easedT,
    ),
    warmAccentIntensity: lerp(
      startKf.lighting.warmAccentIntensity,
      endKf.lighting.warmAccentIntensity,
      easedT,
    ),
    exposure: lerp(
      startKf.lighting.exposure,
      endKf.lighting.exposure,
      easedT,
    ),
  };

  const activeKeyframe = getSceneAtProgress(keyframes, p);

  return {
    position,
    target,
    fov,
    lighting,
    activeKeyframe,
    nextKeyframe: endKf,
    localProgress: rawT,
    doorOpenFactor: getEntranceDoorProgress(p),
  };
}

/**
 * Pure computation of photorealistic visual layer opacities, zoom scales, and
 * parallax offsets for every chapter at a given normalized scroll progress.
 * Guarantees seamless edge-safe scaling whenever parallax panning is active.
 */
export function computeStageLayers(
  keyframes: readonly CameraKeyframe[],
  scrollProgress: number,
  reducedMotion: boolean,
): StageLayerState[] {
  const count = keyframes.length;
  if (count === 0) return [];

  const p = clamp01(scrollProgress);

  let idxA = 0;
  for (let i = 0; i < count - 1; i++) {
    if (p >= keyframes[i].progress) {
      idxA = i;
    }
  }
  const idxB = Math.min(idxA + 1, count - 1);
  const kfA = keyframes[idxA];
  const kfB = keyframes[idxB];
  const span = kfB.progress - kfA.progress;
  const segT = span > 0 ? clamp01((p - kfA.progress) / span) : 0;

  // Wide, silky cinematic crossfade across the middle-to-end of each chapter span
  const blend = idxA === idxB ? 0 : smoothstep((segT - 0.32) / 0.52);

  return keyframes.map((kf, i) => {
    let opacity = 0;
    let localMotionT = 0;

    if (i === idxA && i === idxB) {
      opacity = 1;
      const tailSpan = Math.max(0.01, 1 - kf.progress);
      localMotionT = clamp01((p - kf.progress) / tailSpan);
    } else if (i === idxA) {
      opacity = 1 - blend;
      localMotionT = segT;
    } else if (i === idxB) {
      opacity = blend;
      localMotionT = clamp01(segT * 0.35);
    }

    const easedMotion = smoothstep(localMotionT);
    const scale = reducedMotion
      ? 1
      : lerp(kf.motion.scaleFrom, kf.motion.scaleTo, easedMotion);
    const panX = reducedMotion
      ? 0
      : lerp(kf.motion.panXFrom, kf.motion.panXTo, easedMotion);
    const panY = reducedMotion
      ? 0
      : lerp(kf.motion.panYFrom, kf.motion.panYTo, easedMotion);

    return {
      id: kf.id,
      opacity,
      scale,
      panX,
      panY,
      visible: opacity > 0.004,
    };
  });
}
