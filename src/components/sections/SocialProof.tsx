"use client";

/**
 * sections/SocialProof.tsx
 * ------------------------
 * Social proof strip — sits between Hero and Services.
 * Top: 4 metric cards with icons.
 * Bottom: logo strip with hover opacity.
 * White background, subtle borders, fade-up animation.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const METRICS = [
    {
        value: "10+",
        label: "AI Systems Built",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
            </svg>
        ),
        accent: "#6366f1",
    },
    {
        value: "4",
        label: "MVPs Launched",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        accent: "#0ea5e9",
    },
    {
        value: "+127%",
        label: "Average Growth",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 6l-9.5 9.5-5-5L1 18" />
                <path d="M17 6h6v6" />
            </svg>
        ),
        accent: "#10b981",
    },
    {
        value: "24/7",
        label: "Automation Running",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
            </svg>
        ),
        accent: "#f59e0b",
    },
];

const LOGOS = ["OpenAI", "AWS", "Stripe", "MongoDB", "Vercel"];

export default function SocialProof() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.2 });

    return (
        <section
            style={{
                background: "#ffffff",
                paddingTop: 60,
                paddingBottom: 60,
                borderBottom: "1px solid rgba(0,0,0,0.06)",
            }}
        >
            <div
                ref={ref}
                style={{
                    maxWidth: 1400,
                    margin: "0 auto",
                    paddingLeft: 32,
                    paddingRight: 32,
                    display: "flex",
                    flexDirection: "column",
                    gap: 48,
                }}
            >
                {/* Label */}
                <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.45, ease: EASE }}
                    style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "#94a3b8",
                        margin: 0,
                        textAlign: "center",
                    }}
                >
                    Trusted by founders &amp; teams
                </motion.p>

                {/* Metric cards */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: 20,
                    }}
                >
                    {METRICS.map((m, i) => (
                        <motion.div
                            key={m.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                            whileHover={{ y: -6, boxShadow: "0px 16px 40px rgba(0,0,0,0.08)" }}
                            style={{
                                background: "#ffffff",
                                border: "1px solid rgba(0,0,0,0.07)",
                                borderRadius: 20,
                                padding: "28px 24px",
                                display: "flex",
                                flexDirection: "column",
                                gap: 12,
                                boxShadow: "0px 2px 12px rgba(0,0,0,0.04)",
                                cursor: "default",
                                transition: "box-shadow 0.25s ease",
                            }}
                        >
                            {/* Icon */}
                            <div
                                style={{
                                    width: 40,
                                    height: 40,
                                    borderRadius: 12,
                                    background: `${m.accent}12`,
                                    border: `1px solid ${m.accent}25`,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: m.accent,
                                }}
                            >
                                {m.icon}
                            </div>

                            {/* Value */}
                            <div
                                style={{
                                    fontSize: 36,
                                    fontWeight: 800,
                                    color: "#0f172a",
                                    lineHeight: 1,
                                    letterSpacing: "-1px",
                                }}
                            >
                                {m.value}
                            </div>

                            {/* Label */}
                            <div
                                style={{
                                    fontSize: 13,
                                    fontWeight: 500,
                                    color: "#64748b",
                                    lineHeight: 1.4,
                                }}
                            >
                                {m.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Logo strip */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 48,
                        flexWrap: "wrap",
                    }}
                >
                    {LOGOS.map((name) => (
                        <motion.span
                            key={name}
                            style={{
                                fontSize: 15,
                                fontWeight: 700,
                                color: "rgba(15,23,42,0.18)",
                                letterSpacing: "-0.3px",
                                cursor: "default",
                                transition: "color 0.2s ease",
                            }}
                            whileHover={{ color: "rgba(15,23,42,0.55)" }}
                        >
                            {name}
                        </motion.span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
