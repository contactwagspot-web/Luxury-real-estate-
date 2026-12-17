interface LoadingScreenProps {
  progress: number;
  stageLabel: string;
  isComplete: boolean;
}

export function LoadingScreen({
  progress,
  stageLabel,
  isComplete,
}: LoadingScreenProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading LUXORA architectural estate experience"
      data-testid="loading-screen"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0C0E] px-6 transition-opacity duration-700 ${
        isComplete
          ? 'opacity-0 pointer-events-none'
          : 'opacity-100 pointer-events-auto'
      }`}
    >
      <div className="w-full max-w-md flex flex-col items-center text-center">
        <p className="text-[11px] tracking-[0.38em] uppercase text-[#C9A96E] mb-4">
          Private Architectural Showcase
        </p>

        <h1 className="font-editorial text-5xl md:text-6xl tracking-[0.22em] font-normal text-[#F4EFE6] mb-10">
          LUXORA
        </h1>

        <div className="w-full h-[1px] bg-[#F4EFE6]/15 relative overflow-hidden mb-5">
          <div
            className="h-full bg-[#C9A96E] transition-all duration-200 ease-out"
            style={{ width: `${clamped}%` }}
          />
        </div>

        <div className="w-full flex items-center justify-between text-xs text-[#9B958B]">
          <span className="truncate pr-4">{stageLabel}</span>
          <span className="font-mono-lux text-[#F4EFE6] shrink-0">
            {clamped}%
          </span>
        </div>
      </div>
    </div>
  );
}
