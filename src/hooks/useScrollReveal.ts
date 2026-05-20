/**
 * hooks/useScrollReveal.ts
 * ------------------------
 * Returns a ref + inView boolean using Framer Motion's useInView.
 * Attach the ref to any element to trigger entrance animations
 * only when it enters the viewport. Fires once by default.
 */

"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

// Framer Motion does not export MarginType publicly — mirror it here
type MarginValue = `${number}${"px" | "%"}`;
type MarginType =
    | MarginValue
    | `${MarginValue} ${MarginValue}`
    | `${MarginValue} ${MarginValue} ${MarginValue}`
    | `${MarginValue} ${MarginValue} ${MarginValue} ${MarginValue}`;

interface UseScrollRevealOptions {
    /** Fraction of element visible before triggering (0–1) */
    amount?: number;
    /** Only trigger once, not on every scroll in/out */
    once?: boolean;
    /** Margin around the root — same syntax as CSS margin */
    margin?: MarginType;
}

export function useScrollReveal({
    amount = 0.15,
    once = true,
    margin = "0px",
}: UseScrollRevealOptions = {}) {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { amount, once, margin });

    return { ref, isInView };
}
