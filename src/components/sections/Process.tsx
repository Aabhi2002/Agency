"use client";

/**
 * sections/Process.tsx
 * --------------------
 * White background, centered vertical timeline, alternating zig-zag cards.
 * Cards: 560×240px dark gradient, 140px ghost number, indigo radial glow.
 * Timeline: 2px indigo gradient line, 22px glowing nodes.
 * Hover: translateY(-10px) + scale(1.02) + border + box-shadow glow.
 * Responsive: single column on tablet/mobile, center line stays.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const STEPS = [
    {
        number: "01",
        title: "Discover",
        description:
            "We map your business problem, define success metrics and identify the fastest path to value.",
        side: "left" as const,
    },
    {
        number: "02",
        title: "Design",
        description:
            "Architecture, system design and UI — built for scale from day one, not retrofitted later.",
        side: "right" as const,
    },
    {
        number: "03",
        title: "Develop",
        description:
            "Rapid engineering sprints with daily updates. AI systems, automation pipelines and full-stack products.",
        side: "left" as const,
    },
    {
        number: "04",
        title: "Deliver",
        description:
            "Production deploy, monitoring, handoff and ongoing support. We ship and stay accountable.",
        side: "right" as const,
    },
];

/* ─── Card ─────────────────────────────────────────────── */
function StepCard({ step }: { step: (typeof STEPS)[0] }) {
    return (
        <motion.div
            whileHover={{
                y: -10,
                scale: 1.02,
                borderColor: "rgba(99,102,241,0.45)",
                boxShadow:
                    "0 30px 80px rgba(4,12,30,0.22), 0 0 40px rgba(99,102,241,0.18)",
            }}
            transition={{ duration: 0.45, ease: EASE }}
            style={{
                width: 560,
                minHeight: 240,
                borderRadius: 28,
                padding: 40,
                background: "linear-gradient(135deg, #071936 0%, #061328 100%)",
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: "0 30px 60px rgba(4,12,30,0.15)",
                position: "relative",
                overflow: "hidden",
                cursor: "default",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
            }}
        >
            {/* Radial glow — top-left ::before equivalent */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background:
                        "radial-gradient(circle at top left, rgba(99,102,241,0.18), transparent 60%)",
                    opacity: 0.8,
                    pointerEvents: "none",
                }}
            />

            {/* Ghost step number */}
            <div
                style={{
                    position: "absolute",
                    top: -16,
                    right: 24,
                    fontSize: 140,
                    fontWeight: 800,
                    lineHeight: 1,
                    color: "#ffffff",
                    opacity: 0.08,
                    letterSpacing: "-6px",
                    userSelect: "none",
                    pointerEvents: "none",
                    fontVariantNumeric: "tabular-nums",
                }}
            >
                {step.number}
            </div>

            {/* Content */}
            <div style={{ position: "relative", zIndex: 1 }}>
                <h3
                    style={{
                        fontSize: 28,
                        fontWeight: 700,
                        color: "#ffffff",
                        margin: "0 0 0",
                        lineHeight: 1.15,
                        letterSpacing: "-0.4px",
                        marginTop: 24,
                    }}
                >
                    {step.title}
                </h3>
                <p
                    style={{
                        fontSize: 16,
                        lineHeight: 1.8,
                        color: "rgba(255,255,255,0.55)",
                        margin: 0,
                        marginTop: 18,
                    }}
                >
                    {step.description}
                </p>
            </div>
        </motion.div>
    );
}

/* ─── Timeline step row ─────────────────────────────────── */
function TimelineStep({
    step,
    index,
    inView,
    isFirst,
    isLast,
}: {
    step: (typeof STEPS)[0];
    index: number;
    inView: boolean;
    isFirst: boolean;
    isLast: boolean;
}) {
    const isLeft = step.side === "left";

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "1fr 56px 1fr",
                position: "relative",
            }}
        >
            {/* ── Left card slot ── */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                    paddingRight: 52,
                    paddingTop: 32,
                    paddingBottom: 32,
                }}
            >
                {isLeft && (
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: index * 0.13, ease: EASE }}
                    >
                        <StepCard step={step} />
                    </motion.div>
                )}
            </div>

            {/* ── Center: line + node ── */}
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    position: "relative",
                }}
            >
                {/* Line above node */}
                <div
                    style={{
                        width: 2,
                        flex: 1,
                        background: isFirst
                            ? "transparent"
                            : "linear-gradient(180deg, rgba(99,102,241,0.4), rgba(99,102,241,0.15))",
                    }}
                />

                {/* Node */}
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ duration: 0.4, delay: index * 0.13 + 0.15, ease: EASE }}
                    style={{ position: "relative", flexShrink: 0, zIndex: 2 }}
                >
                    <div
                        style={{
                            width: 22,
                            height: 22,
                            borderRadius: "50%",
                            background: "#ffffff",
                            border: "2px solid #6366f1",
                            boxShadow: "0 0 25px rgba(99,102,241,0.35)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <div
                            style={{
                                width: 9,
                                height: 9,
                                borderRadius: "50%",
                                background: "#6366f1",
                            }}
                        />
                    </div>
                    {/* Pulse — first node only */}
                    {isFirst && (
                        <motion.div
                            animate={{ scale: [1, 2.4], opacity: [0.45, 0] }}
                            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                            style={{
                                position: "absolute",
                                inset: -5,
                                borderRadius: "50%",
                                border: "1px solid rgba(99,102,241,0.5)",
                                pointerEvents: "none",
                            }}
                        />
                    )}
                </motion.div>

                {/* Line below node */}
                <div
                    style={{
                        width: 2,
                        flex: 1,
                        background: isLast
                            ? "transparent"
                            : "linear-gradient(180deg, rgba(99,102,241,0.15), rgba(99,102,241,0.4))",
                    }}
                />
            </div>

            {/* ── Right card slot ── */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "flex-start",
                    alignItems: "center",
                    paddingLeft: 52,
                    paddingTop: 32,
                    paddingBottom: 32,
                }}
            >
                {!isLeft && (
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: index * 0.13, ease: EASE }}
                    >
                        <StepCard step={step} />
                    </motion.div>
                )}
            </div>
        </div>
    );
}

/* ─── Section ───────────────────────────────────────────── */
export default function Process() {
    const headerRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<HTMLDivElement>(null);
    const headerInView = useInView(headerRef, { once: true, amount: 0.4 });
    const timelineInView = useInView(timelineRef, { once: true, amount: 0.08 });

    return (
        <section
            style={{
                background: "#ffffff",
                paddingTop: 140,
                paddingBottom: 140,
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Subtle grid texture — same as Services section */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                        "linear-gradient(rgba(0,0,0,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.022) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                    pointerEvents: "none",
                }}
            />

            <div
                style={{
                    maxWidth: 1400,
                    margin: "0 auto",
                    paddingLeft: 32,
                    paddingRight: 32,
                    position: "relative",
                }}
            >
                {/* ── Header — unchanged ── */}
                <motion.div
                    ref={headerRef}
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 20,
                        marginBottom: 96,
                    }}
                >
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={headerInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, ease: EASE }}
                        style={{
                            fontSize: 13,
                            fontWeight: 700,
                            letterSpacing: "2px",
                            textTransform: "uppercase",
                            color: "#6366f1",
                            margin: 0,
                        }}
                    >
                        Process
                    </motion.p>

                    <div
                        style={{
                            display: "flex",
                            alignItems: "flex-end",
                            justifyContent: "space-between",
                            gap: 48,
                            flexWrap: "wrap",
                        }}
                    >
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={headerInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
                            style={{
                                fontSize: 48,
                                fontWeight: 700,
                                lineHeight: 1.1,
                                letterSpacing: "-1px",
                                color: "#0f172a",
                                margin: 0,
                                maxWidth: 480,
                            }}
                        >
                            How we build products{" "}
                            <span style={{ color: "#6366f1" }}>that ship.</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={headerInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
                            style={{
                                fontSize: 17,
                                lineHeight: 1.8,
                                color: "#64748b",
                                maxWidth: 440,
                                margin: 0,
                            }}
                        >
                            From idea to launch — we move fast and focus on building systems
                            that create real business value.
                        </motion.p>
                    </div>
                </motion.div>

                {/* ── Timeline ── */}
                <div ref={timelineRef}>
                    {STEPS.map((step, i) => (
                        <TimelineStep
                            key={step.number}
                            step={step}
                            index={i}
                            inView={timelineInView}
                            isFirst={i === 0}
                            isLast={i === STEPS.length - 1}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
