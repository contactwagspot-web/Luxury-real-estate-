import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ScrollStateRefValue } from '../hooks/useScrollProgress';

gsap.registerPlugin(ScrollTrigger);

interface ScrollCameraTimelineProps {
  triggerRef: React.RefObject<HTMLDivElement | null>;
  scrollStateRef: React.MutableRefObject<ScrollStateRefValue>;
  onInvalidateScene: () => void;
  reducedMotion: boolean;
}

export function scrollToJourneyProgress(
  triggerEl: HTMLElement | null,
  targetProgress: number,
  reducedMotion: boolean,
): void {
  if (!triggerEl) return;
  const rect = triggerEl.getBoundingClientRect();
  const top = rect.top + window.scrollY;
  const scrollableDistance = Math.max(
    1,
    triggerEl.offsetHeight - window.innerHeight,
  );
  const targetY =
    top + Math.min(1, Math.max(0, targetProgress)) * scrollableDistance;

  window.scrollTo({
    top: targetY,
    behavior: reducedMotion ? 'auto' : 'smooth',
  });
}

export function ScrollCameraTimeline({
  triggerRef,
  scrollStateRef,
  onInvalidateScene,
  reducedMotion,
}: ScrollCameraTimelineProps) {
  useEffect(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: reducedMotion ? false : 0.55,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        scrollStateRef.current.targetProgress = self.progress;
        onInvalidateScene();
      },
    });

    // Ensure initial sync if page reloads mid-scroll
    scrollStateRef.current.targetProgress = st.progress;
    scrollStateRef.current.progress = st.progress;
    onInvalidateScene();

    const handleOrientationRefresh = () => {
      window.setTimeout(() => ScrollTrigger.refresh(), 120);
    };
    window.addEventListener('orientationchange', handleOrientationRefresh);

    return () => {
      window.removeEventListener('orientationchange', handleOrientationRefresh);
      st.kill();
    };
  }, [triggerRef, scrollStateRef, onInvalidateScene, reducedMotion]);

  return null;
}
