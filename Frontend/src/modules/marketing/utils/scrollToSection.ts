import type { MouseEvent } from "react";

/**
 * Scrolls to an in-page section without writing a hash into the URL.
 *
 * A plain `<a href="#faq">` leaves `#faq` in the address bar, so every
 * subsequent reload re-scrolls the visitor to the FAQ instead of the top of the
 * page. Handling the scroll ourselves keeps the URL clean, and lets the scroll
 * be instant for anyone who has asked for reduced motion.
 *
 * The `href` is left on the anchor so it still behaves like a link — keyboard
 * activation, "copy link address", and middle-click all keep working, and it
 * degrades to the native jump if this handler ever fails to run.
 */
export function scrollToSection(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith("#")) return;

  const target = document.querySelector(href);
  if (!target) return;

  event.preventDefault();

  const prefersReducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  target.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  });
}

/**
 * Drops any `#section` left over from a previous visit and returns to the top.
 *
 * Called once when the landing page mounts. Without it, a visitor who clicked
 * "FAQ" and later reloaded would land mid-page every time, which reads as the
 * page being broken.
 */
export function clearSectionHash() {
  if (!window.location.hash) return;

  window.history.replaceState(
    null,
    "",
    window.location.pathname + window.location.search,
  );
  window.scrollTo(0, 0);
}
