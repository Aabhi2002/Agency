/**
 * hooks/useReducedMotion.ts
 * -------------------------
 * Respects the user's OS-level "reduce motion" preference.
 * Use this to conditionally disable or simplify animations.
 * Every animated component should check this before animating.
 */

"use client";

import { useReducedMotion as useFramerReducedMotion } from "framer-motion";

export function useReducedMotion(): boolean {
    return useFramerReducedMotion() ?? false;
}
