"use client";

/**
 * layout/ConversionStrip.tsx
 * --------------------------
 * Sticky bottom conversion strip — visible on all pages.
 * Hides when the footer enters the viewport.
 * Entrance: translateY(40px) → 0, opacity 0 → 1 on mount.
 * Desktop: centered, max-width 560px.
 * Mobile: full width with side padding.
 */

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ConversionStrip() {
    const [visible, setVisible] = useState(false);
    const [hidden, setHidden] = useState(false);

    // Entrance delay — let the page settle first
    useEffect(() => {
        const t = setTimeout(() => setVisible(true), 1200);
        return () => clearTimeout(t);
    }, []);

    // Hide when footer is in view
    useEffect(() => {
        const footer = document.querySelector("footer");
        if (!footer) return;

        const observer = new IntersectionObserver(
            ([entry]) => setHidden(entry.isIntersecting),
            { threshold: 0.1 }
        );
        observer.observe(footer);
        return () => observer.disconnect();
    }, []);

    return (
        <AnimatePresence>
            {visible && !hidden && (
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 24 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    style={{
                        position: "fixed",
                        bottom: 24,
                        left: "50%",
                        transform: "translateX(-50%)",
                        zIndex: 998,
                        width: "calc(100vw - 48px)",
                        maxWidth: 560,
                        pointerEvents: "auto",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 16,
                            background: "rgba(7,25,54,0.92)",
                            backdropFilter: "blur(20px)",
                            WebkitBackdropFilter: "blur(20px)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            borderRadius: 18,
                            padding: "14px 18px",
                            boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
                        }}
                    >
                        {/* ── Left: status ── */}
                        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                            {/* Pulse dot */}
                            <div style={{ position: "relative", flexShrink: 0 }}>
                                <div
                                    style={{
                                        width: 8,
                                        height: 8,
                                        borderRadius: "50%",
                                        background: "#10b981",
                                        boxShadow: "0 0 8px rgba(16,185,129,0.7)",
                                    }}
                                />
                                <motion.div
                                    animate={{ scale: [1, 2.2], opacity: [0.5, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                                    style={{
                                        position: "absolute",
                                        inset: -3,
                                        borderRadius: "50%",
                                        border: "1px solid rgba(16,185,129,0.5)",
                                        pointerEvents: "none",
                                    }}
                                />
                            </div>

                            {/* Text */}
                            <div style={{ minWidth: 0 }}>
                                <div
                                    style={{
                                        fontSize: 13,
                                        fontWeight: 600,
                                        color: "rgba(255,255,255,0.88)",
                                        lineHeight: 1.2,
                                        whiteSpace: "nowrap",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                    }}
                                >
                                    Available for selected projects
                                </div>
                                <div
                                    style={{
                                        fontSize: 11,
                                        color: "rgba(255,255,255,0.35)",
                                        marginTop: 2,
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    AI systems · MVPs · Automation
                                </div>
                            </div>
                        </div>

                        {/* ── Right: buttons ── */}
                        <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                            {/* Primary */}
                            <motion.a
                                href="#contact"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 6,
                                    height: 38,
                                    paddingLeft: 18,
                                    paddingRight: 18,
                                    borderRadius: 10,
                                    fontSize: 13,
                                    fontWeight: 600,
                                    background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                                    color: "#ffffff",
                                    textDecoration: "none",
                                    boxShadow: "0 4px 16px rgba(99,102,241,0.3)",
                                    whiteSpace: "nowrap",
                                }}
                                whileHover={{ y: -2, boxShadow: "0 8px 24px rgba(99,102,241,0.4)" }}
                                whileTap={{ scale: 0.97, y: 0 }}
                                transition={{ duration: 0.16, ease: "easeOut" }}
                            >
                                Book a Call
                                <ArrowRight size={13} strokeWidth={2.5} />
                            </motion.a>

                            {/* Secondary */}
                            <motion.a
                                href="#contact"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 6,
                                    height: 38,
                                    paddingLeft: 14,
                                    paddingRight: 14,
                                    borderRadius: 10,
                                    fontSize: 13,
                                    fontWeight: 500,
                                    background: "rgba(255,255,255,0.06)",
                                    color: "rgba(255,255,255,0.65)",
                                    textDecoration: "none",
                                    border: "1px solid rgba(255,255,255,0.1)",
                                    whiteSpace: "nowrap",
                                }}
                                whileHover={{ y: -2, color: "#ffffff", background: "rgba(255,255,255,0.1)" }}
                                whileTap={{ scale: 0.97, y: 0 }}
                                transition={{ duration: 0.16, ease: "easeOut" }}
                            >
                                <MessageSquare size={13} strokeWidth={2} />
                                Send Message
                            </motion.a>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
