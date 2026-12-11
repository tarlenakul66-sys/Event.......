import { RefObject, useCallback, useEffect, useState } from 'react';

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Tracks 0..1 traversal progress of a section through the viewport using rAF-throttled scroll.
 */
export function useSectionScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = Math.max(window.innerHeight, 1);
      const total = vh + rect.height;
      const passed = vh - rect.top;
      const clamped = Math.min(1, Math.max(0, passed / Math.max(total, 1)));
      setProgress(clamped);
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [ref]);

  return progress;
}

/**
 * Tracks one-shot reveal once a section enters or has already passed the viewport.
 */
export function useSectionReveal(ref: RefObject<HTMLElement | null>): boolean {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || revealed) return;

    if (prefersReducedMotion()) {
      setRevealed(true);
      return;
    }

    const checkVisible = (): boolean => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 220) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    let observer: IntersectionObserver | undefined;
    const onScroll = () => {
      if (checkVisible()) {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        observer?.disconnect();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 220)) {
            setRevealed(true);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            observer?.disconnect();
          }
        },
        { rootMargin: '200px 0px', threshold: 0 }
      );
      observer.observe(el);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      observer?.disconnect();
    };
  }, [ref, revealed]);

  return revealed;
}

/**
 * Interactive local pointer coordinates (normalized -1..1 + percentage 0..100)
 * for smooth 3D card tilt and cursor-following light sheen.
 */
export function useInteractiveTilt(maxDeg = 5) {
  const [state, setState] = useState({ rx: 0, ry: 0, px: 50, py: 50, active: false });

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (prefersReducedMotion()) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const nx = x * 2 - 1;
      const ny = y * 2 - 1;
      setState({
        rx: Number((-ny * maxDeg).toFixed(2)),
        ry: Number((nx * maxDeg).toFixed(2)),
        px: Number((x * 100).toFixed(1)),
        py: Number((y * 100).toFixed(1)),
        active: true,
      });
    },
    [maxDeg]
  );

  const onMouseLeave = useCallback(() => {
    setState({ rx: 0, ry: 0, px: 50, py: 50, active: false });
  }, []);

  return { tiltState: state, onMouseMove, onMouseLeave };
}
