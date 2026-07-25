import { useCallback, useEffect, useRef } from "react";

/**
 * Drifts a decorative element vertically as its container passes through the
 * viewport, at a fraction of the scroll speed.
 *
 * The transform is written straight to the DOM node inside a requestAnimationFrame
 * callback rather than through React state — scrolling must never trigger a
 * render, or the whole page re-reconciles on every frame.
 *
 * Displacement is measured from the parent element's centre, so the element sits
 * at its authored position when the parent is centred in the viewport and drifts
 * symmetrically either side of that. Anything using this must live inside an
 * `overflow-hidden` container, or the drift will extend the page.
 *
 * No-ops entirely when the visitor has asked for reduced motion — parallax is a
 * known vestibular trigger.
 */
export function useParallax<T extends HTMLElement | SVGElement>(speed = 0.12) {
  const nodeRef = useRef<T | null>(null);

  const ref = useCallback((node: T | null) => {
    nodeRef.current = node;
  }, []);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const container = node.parentElement;
    if (!container) return;

    let frame: number | null = null;

    const apply = () => {
      frame = null;
      const rect = container.getBoundingClientRect();
      const distanceFromCentre =
        rect.top + rect.height / 2 - window.innerHeight / 2;
      node.style.transform = `translate3d(0, ${(-distanceFromCentre * speed).toFixed(2)}px, 0)`;
    };

    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(apply);
    };

    node.style.willChange = "transform";
    apply();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== null) window.cancelAnimationFrame(frame);
      node.style.willChange = "";
      node.style.transform = "";
    };
  }, [speed]);

  return ref;
}
