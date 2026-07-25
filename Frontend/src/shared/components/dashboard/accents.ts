/**
 * Colour rules for dashboard stat tiles and quick actions.
 *
 * The rule is **one colour per meaning, the same on every dashboard**. Cases are
 * green for a client, a lawyer and a registrar alike; a calendar is always
 * indigo. Previously each dashboard picked its own primaries, so purple meant
 * "hearings" on one screen and "earnings" on the next.
 *
 * The palette is deliberately deep and muted rather than primary — it has to sit
 * beside `#01411C` without looking like a toy. Green stays the anchor and keeps
 * the brand's most important concept (cases); the others are far enough apart in
 * hue to be told apart at 44px with a white glyph on top.
 *
 * `attention` and `alert` are the only bright colours here, which is what makes
 * them impossible to miss. That only holds while they stay rare — drive them
 * from a live count via `attentionAccent`, never as a fixed style, or a tile
 * ends up shouting when there is nothing to act on.
 */

export const STAT_ACCENT = {
  /** Cases — the brand's core concept. */
  case: "bg-brand-900",
  /** Anything on a calendar: hearings, schedules, dates. */
  hearing: "bg-indigo-700",
  /** Communication: messages, chat, notifications. */
  message: "bg-sky-700",
  /** Money: earnings, payments, payouts. Brass, matching the brand accent. */
  money: "bg-seal-700",
  /** Documents and signatures at rest. */
  document: "bg-teal-700",
  /** Completed, approved, processed. */
  done: "bg-emerald-600",
  /** Waiting on the user — the only bright warm colour on the screen. */
  attention: "bg-amber-500",
  /** Something is wrong: returned, rejected, overdue. */
  alert: "bg-rose-600",
} as const;

/**
 * Quick-action tiles share the same accents — the colour lives on the icon chip
 * rather than the tile, so the panel reads as a set instead of six equally loud
 * blocks. Same concept, same colour as the stat card above it.
 */
export const ACTION_ACCENT = STAT_ACCENT;

/**
 * Amber only while the count is non-zero, otherwise the resting colour.
 *
 * "Pending Signatures" previously rendered amber even at zero, so the dashboard
 * flagged a task that did not exist.
 */
export function attentionAccent(count: number, restingAccent: string) {
  return count > 0 ? STAT_ACCENT.attention : restingAccent;
}
