import { CAMERA_KEYFRAMES } from '../animation/cameraKeyframes';
import type { SceneId } from '../utils/cameraMath';

interface WebGLFallbackProps {
  activeSceneId: SceneId;
  reason?: string;
}

export function WebGLFallback({ activeSceneId, reason }: WebGLFallbackProps) {
  const kf =
    CAMERA_KEYFRAMES.find((item) => item.id === activeSceneId) ??
    CAMERA_KEYFRAMES[0];

  return (
    <div
      data-testid="webgl-fallback"
      className="relative w-full h-full overflow-hidden bg-[#0B0C0E]"
    >
      <img
        src={kf.imageSrc}
        alt={`${kf.title} — LUXORA architectural estate`}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover transition-opacity duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/80 via-[#0B0C0E]/15 to-[#0B0C0E]/50" />
      {reason && <div className="sr-only">{reason}</div>}
    </div>
  );
}
