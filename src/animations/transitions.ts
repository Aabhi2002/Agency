/**
 * animations/transitions.ts
 * -------------------------
 * Named transition presets for Framer Motion.
 * Import these instead of writing raw transition objects.
 */

import { Transition } from "framer-motion";

/** Smooth spring — feels physical, good for interactive elements */
export const spring: Transition = {
    type: "spring",
    stiffness: 300,
    damping: 30,
};

/** Snappy spring — tighter, for hover/focus micro-interactions */
export const snappySpring: Transition = {
    type: "spring",
    stiffness: 500,
    damping: 40,
};

/** Ease out — standard entrance transition */
export const easeOut: Transition = {
    duration: 0.4,
    ease: [0.22, 1, 0.36, 1],
};

/** Slow ease — for large hero elements */
export const slowEase: Transition = {
    duration: 0.8,
    ease: [0.22, 1, 0.36, 1],
};
