// /lib/motion/easings.ts
// Motion tokens — single source of truth for the design + animation system.
// These mirror the `--ease-*` and `--duration-*` tokens in app/globals.css.

/** Easings (custom curves; never the Tailwind/Motion built-ins). */
export const easings = {
  /** Entrances / UI responds: enter → ease-out */
  out: "cubic-bezier(0.23, 1, 0.32, 1)",
  /** On-screen movement */
  inOut: "cubic-bezier(0.77, 0, 0.175, 1)",
  /** iOS-like drawer curve */
  drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
  /** Default / hover & color (Sonner-grade ease) */
  default: "cubic-bezier(0.4, 0, 0.2, 1)",
  /** Constant motion */
  linear: "linear",
} as const;

/** Durations in seconds (matches the `--duration-*` tokens in globals.css). */
export const durations = {
  /** Button press feedback */
  press: 0.16,
  /** Tooltips / small popovers / icon fades */
  fast: 0.15,
  /** Hover lifts, list rows, small transitions */
  base: 0.2,
  /** Dropdowns, accordions, base entrances */
  slow: 0.25,
  /** Modals / drawers */
  modal: 0.3,
  /** Toasts (Sonner) */
  toast: 0.4,
} as const;

/** Control points for Motion's `ease` option, which does not accept CSS
 *  `cubic-bezier()` strings. Mirrors `easings.out`. */
export const easeOutPoints: [number, number, number, number] = [
  0.23, 1, 0.32, 1,
];
