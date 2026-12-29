import { useEffect, useState } from "react";

export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export function useViewportIdle() {
  const [idle, setIdle] = useState(true);

  useEffect(() => {
    const events = ["scroll", "pointermove", "pointerdown", "touchmove", "wheel", "keydown"] as const;
    let timer: number;
    const markActive = () => {
      setIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIdle(true), 650);
    };
    for (const event of events) window.addEventListener(event, markActive, { passive: true });
    return () => {
      window.clearTimeout(timer);
      for (const event of events) window.removeEventListener(event, markActive);
    };
  }, []);

  return idle;
}

export function clampUnit(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function stickyScrollRange(track: HTMLElement, viewport: HTMLElement) {
  return Math.max(1, track.offsetHeight - viewport.offsetHeight);
}

export function stickyScrollProgress(track: HTMLElement, viewport: HTMLElement) {
  return clampUnit(-track.getBoundingClientRect().top / stickyScrollRange(track, viewport));
}

export type ScrollReturn = {
  scrollY: number;
  opener: HTMLElement;
};

export function captureScrollReturn(opener: HTMLElement): ScrollReturn {
  return { scrollY: window.scrollY, opener };
}

export function restoreScrollReturn({ scrollY, opener }: ScrollReturn) {
  window.scrollTo({ top: scrollY, behavior: "instant" });
  opener.focus({ preventScroll: true });
}
