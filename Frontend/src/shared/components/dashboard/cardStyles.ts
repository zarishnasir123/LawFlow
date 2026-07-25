/**
 * Shared surface styling for every dashboard card.
 *
 * The page sits on `bg-gray-50`, which is only a shade off white, so a white
 * card needs both a visible edge and a real shadow to separate from it. The
 * previous pale-green border (`border-green-100/70`) disappeared against that
 * background and left the cards looking like flat regions of the page.
 *
 * Two things fix it:
 *  - a neutral grey border, which reads clearly at rest without tinting the card
 *  - a two-layer shadow — a tight contact shadow plus a wider ambient one, which
 *    is what actually makes a surface look lifted rather than outlined
 *
 * Green is then saved for the hover state, so the colour means "you are on this
 * one" rather than being ambient decoration.
 */

/** Resting surface: rounded, visible grey edge, two-layer shadow. */
export const CARD_SURFACE =
  "rounded-2xl border border-gray-200 bg-white shadow-[0_1px_3px_rgba(16,24,40,0.08),0_8px_20px_-6px_rgba(16,24,40,0.12)]";

/**
 * Hover for cards that do something when clicked. The lift plus the green glow
 * is the affordance — do not apply this to a card that is not interactive, or it
 * promises a click that never happens.
 */
export const CARD_INTERACTIVE =
  "transition-all duration-200 hover:-translate-y-0.5 hover:border-green-300 hover:shadow-[0_2px_4px_rgba(1,65,28,0.08),0_14px_30px_-8px_rgba(1,65,28,0.38)]";

/** Softer hover for static panels: the glow without the lift. */
export const CARD_STATIC_HOVER =
  "transition-shadow duration-200 hover:border-green-200 hover:shadow-[0_1px_3px_rgba(16,24,40,0.08),0_10px_24px_-6px_rgba(1,65,28,0.24)]";
