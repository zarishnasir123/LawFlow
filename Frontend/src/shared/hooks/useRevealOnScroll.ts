import { useCallback, useRef, useState } from "react";

interface UseRevealOnScrollOptions {
  /** How much of the element must be on screen before it reveals. */
  threshold?: number;
  /** Shifts the trigger line so elements reveal slightly before the viewport edge. */
  rootMargin?: string;
}

/**
 * Reveals an element once it scrolls into view, and never hides it again.
 *
 * Returns a callback ref rather than an object ref so the observer attaches on
 * the same commit the node mounts — with an object ref plus an effect, a section
 * already inside the viewport on first paint can flash empty before revealing.
 *
 * Reveals immediately (and skips the observer entirely) when the visitor has
 * asked for reduced motion, or when IntersectionObserver is unavailable.
 */
export function useRevealOnScroll<T extends HTMLElement>({
  threshold = 0.15,
  rootMargin = "0px 0px -10% 0px",
}: UseRevealOnScrollOptions = {}) {
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const ref = useCallback(
    (node: T | null) => {
      observerRef.current?.disconnect();
      observerRef.current = null;

      if (!node) return;

      const prefersReducedMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
        setIsVisible(true);
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setIsVisible(true);
            observer.disconnect();
            observerRef.current = null;
          }
        },
        { threshold, rootMargin },
      );

      observer.observe(node);
      observerRef.current = observer;
    },
    [threshold, rootMargin],
  );

  return { ref, isVisible };
}
