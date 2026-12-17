import { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowDown } from 'lucide-react';
import { CAMERA_KEYFRAMES } from '../animation/cameraKeyframes';
import type { CameraKeyframe } from '../utils/cameraMath';

interface SceneOverlayProps {
  activeScene: CameraKeyframe;
  progress: number;
  doorOpenFactor: number;
  isPlaceholderStage: boolean;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onSelectProgress: (progress: number) => void;
  onScrollToDetails: () => void;
}

export function SceneOverlay({
  activeScene,
  progress,
  doorOpenFactor,
  isPlaceholderStage,
  reducedMotion,
  onToggleReducedMotion,
  onSelectProgress,
  onScrollToDetails,
}: SceneOverlayProps) {
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const isHero = progress < 0.06;
  const pct = Math.round(progress * 100);

  return (
    <div className="pointer-events-none absolute inset-0 z-20 hidden md:flex flex-col justify-between pt-20 pb-5 px-10">
      {/* Upper Editorial Framing */}
      <div className="max-w-[1360px] w-full mx-auto flex items-start justify-between">
        {isHero ? (
          <div className="max-w-3xl pt-8 lg:pt-12 pointer-events-auto animate-caption-enter">
            <p className="text-[11px] tracking-[0.35em] uppercase text-[#C9A96E] mb-4">
              {activeScene.subtitle}
            </p>
            <h1 className="font-editorial text-5xl lg:text-7xl tracking-[0.04em] font-normal text-[#F4EFE6] leading-[1.04] mb-5 text-balance">
              Beyond Luxury. Beyond Ordinary.
            </h1>
            <p className="text-sm lg:text-base text-[#F4EFE6]/90 mb-8 max-w-xl leading-relaxed">
              {activeScene.description}
            </p>
            <button
              type="button"
              onClick={() => onSelectProgress(CAMERA_KEYFRAMES[1].progress)}
              className="group inline-flex items-center gap-3.5 text-xs tracking-[0.24em] uppercase text-[#C9A96E] hover:text-[#F4EFE6] transition-colors cursor-pointer py-2 focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
            >
              <span className="relative w-4 h-7 flex items-center justify-center overflow-hidden">
                {!reducedMotion ? (
                  <span className="block w-[1px] h-full bg-[#C9A96E] animate-scroll-line" />
                ) : (
                  <ArrowDown className="w-3.5 h-3.5" />
                )}
              </span>
              <span>Scroll to Explore</span>
              <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
          </div>
        ) : (
          <div
            key={activeScene.id}
            data-testid="scene-caption"
            className="max-w-md bg-[#0B0C0E]/88 border border-[#F4EFE6]/14 px-6 py-5 pointer-events-auto animate-caption-enter"
          >
            <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#C9A96E] mb-2">
              <span className="font-mono-lux">{activeScene.chapterNumber}</span>
              <span aria-hidden="true">/</span>
              <span>{activeScene.subtitle}</span>
            </div>
            <h2 className="font-editorial text-3xl text-[#F4EFE6] font-normal tracking-wide mb-2 text-balance">
              {activeScene.title}
            </h2>
            <p className="text-[13px] leading-relaxed text-[#D2CCC1]">
              {activeScene.description}
            </p>
            {!isPlaceholderStage && activeScene.id === 'entrance' && (
              <p className="mt-3 pt-3 border-t border-[#F4EFE6]/10 text-[11px] font-mono-lux text-[#C9A96E]">
                Portal Pivot Clearance: {Math.round(doorOpenFactor * 100)}%
              </p>
            )}
          </div>
        )}

        {/* Right margin minimal Estate Specification link */}
        <div className="pointer-events-auto pt-2">
          <button
            type="button"
            onClick={onScrollToDetails}
            className="text-xs tracking-[0.18em] uppercase text-[#F4EFE6]/85 hover:text-[#C9A96E] border-b border-[#F4EFE6]/25 hover:border-[#C9A96E] pb-1 transition-colors cursor-pointer whitespace-nowrap"
          >
            Property Details
          </button>
        </div>
      </div>

      {/* Unified Collapsible Bottom Control Dock */}
      <div className="w-full flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((prev) => !prev)}
          aria-expanded={!dockCollapsed}
          aria-label={dockCollapsed ? 'Show Controls' : 'Hide Controls'}
          className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-1.5 text-[11px] tracking-[0.16em] uppercase bg-[#0B0C0E]/92 border border-b-0 border-[#F4EFE6]/15 text-[#9B958B] hover:text-[#F4EFE6] transition-colors cursor-pointer"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Show Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div
            data-testid="scene-bottom-dock"
            className="pointer-events-auto w-full max-w-[1040px] bg-[#0B0C0E]/92 border border-[#F4EFE6]/15 px-5 py-3 flex flex-col gap-2.5"
          >
            <div className="flex items-center gap-4">
              <span className="font-mono-lux text-[11px] text-[#C9A96E] shrink-0">
                {activeScene.chapterNumber} · {activeScene.label}
              </span>
              <div className="flex-1 h-[2px] bg-[#F4EFE6]/10 relative overflow-hidden">
                <div
                  className="h-full bg-[#C9A96E] transition-all duration-150"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="font-mono-lux text-[11px] text-[#9B958B] shrink-0">
                {pct}%
              </span>
              {isPlaceholderStage && (
                <span className="hidden lg:inline-block text-[10px] tracking-[0.08em] text-[#9B958B] whitespace-nowrap shrink-0">
                  Architectural Preview · GLB Ready
                </span>
              )}
              <button
                type="button"
                onClick={onToggleReducedMotion}
                aria-pressed={reducedMotion}
                className="px-2.5 py-1 text-[11px] tracking-[0.08em] border border-[#F4EFE6]/15 text-[#9B958B] hover:text-[#F4EFE6] hover:border-[#C9A96E]/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {reducedMotion ? 'Motion: Reduced' : 'Motion: Smooth'}
              </button>
            </div>

            <div
              role="tablist"
              aria-label="Architectural scene chapters"
              className="flex items-center justify-between gap-1 pt-1 overflow-x-auto"
            >
              {CAMERA_KEYFRAMES.map((kf) => {
                const isActive = kf.id === activeScene.id;
                return (
                  <button
                    key={kf.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectProgress(kf.progress)}
                    className={`px-3 py-1.5 text-[11px] tracking-[0.05em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#0B0C0E] bg-[#C9A96E] font-medium'
                        : 'text-[#9B958B] hover:text-[#F4EFE6]'
                    }`}
                  >
                    {kf.chapterNumber} · {kf.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
