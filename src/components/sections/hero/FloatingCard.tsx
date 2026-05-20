"use client";

/**
 * hero/FloatingCard.tsx
 * ---------------------
 * Small floating stat/status card that hovers independently.
 * Each card gets its own float offset + duration for organic movement.
 */

import { motion } from "framer-motion";

interface FloatingCardProps {
    children: React.ReactNode;
    /** Initial position relative to parent */
    style?: React.CSSProperties;
    /** Float animation y range in px */
    floatRange?: number;
    /** Float duration in seconds */
    floatDuration?: number;
    /** Entrance delay */
    delay?: number;
}

export default function FloatingCard({
    children,
    style,
    floatRange = 10,
    floatDuration = 4,
    delay = 0,
}: FloatingCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
                delay,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
            }}
            style={{
                position: "absolute",
                background: "#ffffff",
                borderRadius: 18,
                padding: 16,
                boxShadow: "0px 20px 50px rgba(0,0,0,0.08), 0px 1px 0px rgba(255,255,255,0.8) inset",
                border: "1px solid rgba(0,0,0,0.06)",
                zIndex: 10,
                ...style,
            }}
            whileHover={{ y: -6, boxShadow: "0px 28px 60px rgba(0,0,0,0.13)" }}
        >
            {/* Continuous float */}
            <motion.div
                animate={{ y: [0, -floatRange, 0] }}
                transition={{
                    duration: floatDuration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: delay * 0.5,
                }}
            >
                {children}
            </motion.div>
        </motion.div>
    );
}
