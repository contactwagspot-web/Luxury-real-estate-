import { ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { CAMERA_KEYFRAMES } from '../animation/cameraKeyframes';
import type { CameraKeyframe } from '../utils/cameraMath';

interface MobileExperienceProps {
  activeScene: CameraKeyframe;
  progress: number;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onSelectProgress: (progress: number) => void;
}

export function MobileExperience({
  activeScene,
  progress,
  reducedMotion,
  onToggleReducedMotion,
  onSelectProgress,
}: MobileExperienceProps) {
  const currentIdx = CAMERA_KEYFRAMES.findIndex(
    (kf) => kf.id === activeScene.id,
  );
  const prevKf = currentIdx > 0 ? CAMERA_KEYFRAMES[currentIdx - 1] : null;
  const nextKf =
    currentIdx < CAMERA_KEYFRAMES.length - 1
      ? CAMERA_KEYFRAMES[currentIdx + 1]
      : null;

  const isHero = progress < 0.06;

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex md:hidden flex-col justify-between pt-16 pb-[max(0.75rem,env(safe-area-inset-bottom))] px-4">
      {/* Top compact editorial title (keeps portrait mansion photography open) */}
      <div className="pointer-events-auto max-w-sm">
        {isHero ? (
          <div className="bg-[#0B0C0E]/78 border border-[#F4EFE6]/12 px-4 py-4 animate-caption-enter">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#C9A96E] mb-1.5">
              {activeScene.subtitle}
            </p>
            <h1 className="font-editorial text-3xl tracking-[0.04em] text-[#F4EFE6] font-normal leading-[1.08] mb-2 text-balance">
              Beyond Luxury. Beyond Ordinary.
            </h1>
            <button
              type="button"
              onClick={() => onSelectProgress(CAMERA_KEYFRAMES[1].progress)}
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#C9A96E] py-1 cursor-pointer"
            >
              <span>Scroll to Explore</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div
            key={activeScene.id}
            className="bg-[#0B0C0E]/82 border border-[#F4EFE6]/12 px-4 py-3 animate-caption-enter"
          >
            <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#C9A96E] mb-1">
              <span className="font-mono-lux">
                {activeScene.chapterNumber} · {activeScene.label}
              </span>
              <span className="font-mono-lux text-[#9B958B]">
                {Math.round(progress * 100)}%
              </span>
            </div>
            <h2 className="font-editorial text-2xl text-[#F4EFE6] font-normal">
              {activeScene.title}
            </h2>
          </div>
        )}
      </div>

      {/* Compact single-bar mobile footer navigation (keeps total sticky height <= 15% of viewport) */}
      <div className="pointer-events-auto bg-[#0B0C0E]/92 border border-[#F4EFE6]/15 px-3 py-1.5 flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={!prevKf}
          onClick={() => prevKf && onSelectProgress(prevKf.progress)}
          aria-label="Previous architectural scene"
          className="p-2 text-[#F4EFE6] disabled:text-[#9B958B]/40 min-w-[44px] min-h-[40px] flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onToggleReducedMotion}
          aria-pressed={reducedMotion}
          className="px-2.5 py-1.5 text-[11px] tracking-[0.06em] border border-[#F4EFE6]/12 text-[#9B958B] hover:text-[#F4EFE6] whitespace-nowrap"
        >
          {reducedMotion ? 'Motion: Reduced' : `${activeScene.chapterNumber} / 07 · ${activeScene.label}`}
        </button>

        <button
          type="button"
          disabled={!nextKf}
          onClick={() => nextKf && onSelectProgress(nextKf.progress)}
          aria-label="Next architectural scene"
          className="p-2 text-[#C9A96E] disabled:text-[#9B958B]/40 min-w-[44px] min-h-[40px] flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
