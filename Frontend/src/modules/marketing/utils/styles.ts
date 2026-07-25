/**
 * Shared class strings for the marketing page. The app has no Button component
 * and repeats button classes inline everywhere; keeping the landing page's
 * variants in one place stops the eleven sections drifting apart.
 */

const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

/** Solid green — the single primary action on a light band. */
export const BUTTON_PRIMARY = `${BUTTON_BASE} bg-brand-900 text-white shadow-sm hover:bg-brand-800 focus-visible:ring-brand-900 focus-visible:ring-offset-paper`;

/** Outlined — secondary action on a light band. */
export const BUTTON_SECONDARY = `${BUTTON_BASE} border border-brand-200 bg-white text-brand-900 hover:border-brand-300 hover:bg-brand-50 focus-visible:ring-brand-900 focus-visible:ring-offset-paper`;

/** Inverted solid — primary action inside a deep green band. */
export const BUTTON_ON_BRAND = `${BUTTON_BASE} bg-white text-brand-900 shadow-sm hover:bg-brand-50 focus-visible:ring-white focus-visible:ring-offset-brand-900`;

/** Inverted outline — secondary action inside a deep green band. */
export const BUTTON_ON_BRAND_GHOST = `${BUTTON_BASE} border border-white/25 text-white hover:border-white/50 hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-brand-900`;

/** Card surface, matching shared/components/dashboard/Card.tsx but a touch airier. */
export const CARD =
  "rounded-2xl border border-brand-100 bg-white p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)]";

/** Adds the app's established hover lift to a card. */
export const CARD_HOVER =
  "transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-200/40";

/** Small square icon tile used at the top of feature cards. */
export const ICON_TILE =
  "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-900 ring-1 ring-brand-100";

/** Focus ring for links and non-button controls on a light band. */
export const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-900 focus-visible:ring-offset-2 focus-visible:ring-offset-paper rounded-md";
