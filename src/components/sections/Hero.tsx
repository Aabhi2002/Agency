"use client";

/**
 * sections/Hero.tsx
 * -----------------
 * Asymmetric split hero — 45% left copy / 55% right visual.
 * Dark background, no blobs, no gradients, no stock images.
 * Left: badge → headline → description → CTAs → logo strip.
 * Right: rotated browser dashboard + 3 independent floating cards.
 */

import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Zap, Clock } from "lucide-react";
import DashboardMockup from "./hero/DashboardMockup";
import FloatingCard from "./hero/FloatingCard";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Stagger helpers */
const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/* Client logos — text-based, no images */
const LOGOS = ["OpenAI", "AWS", "Stripe", "MongoDB", "Vercel"];

export default function Hero() {
    return (
        <section
            style={{
                minHeight: "100vh",
                background: "#071936",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Subtle noise texture overlay */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
                    opacity: 0.4,
                    pointerEvents: "none",
                }}
            />

            {/* Very subtle top-left light source — not a blob, just a soft glow */}
            <div
                style={{
                    position: "absolute",
                    top: -120,
                    left: -80,
                    width: 600,
                    height: 600,
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
                    pointerEvents: "none",
                }}
            />

            {/* Main container */}
            <div
                style={{
                    maxWidth: 1400,
                    margin: "0 auto",
                    paddingLeft: 32,
                    paddingRight: 32,
                    paddingTop: 180,
                    paddingBottom: 80,
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                }}
            >
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "45fr 55fr",
                        gap: 64,
                        alignItems: "center",
                        width: "100%",
                    }}
                >
                    {/* ─────────────────────────────────────
              LEFT — copy
          ───────────────────────────────────── */}
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="visible"
                        style={{ display: "flex", flexDirection: "column", gap: 32 }}
                    >
                        {/* Badge */}
                        <motion.div variants={item}>
                            <div
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 8,
                                    fontSize: 14,
                                    fontWeight: 500,
                                    padding: "10px 16px",
                                    borderRadius: 999,
                                    background: "rgba(99,102,241,0.12)",
                                    border: "1px solid rgba(99,102,241,0.25)",
                                    color: "#a5b4fc",
                                    width: "fit-content",
                                }}
                            >
                                <span
                                    style={{
                                        width: 6,
                                        height: 6,
                                        borderRadius: "50%",
                                        background: "#6366f1",
                                        boxShadow: "0 0 8px rgba(99,102,241,0.8)",
                                        display: "inline-block",
                                    }}
                                />
                                AI-Powered Product Studio                            </div>
                        </motion.div>

                        <motion.div variants={item}>
                            <h1
                                style={{
                                    fontSize: 72,
                                    fontWeight: 700,
                                    lineHeight: 1,
                                    letterSpacing: "-2px",
                                    color: "#ffffff",
                                    margin: 0,
                                }}
                            >
                                Build{" "}
                                <span
                                    style={{
                                        color: "#6366f1",
                                        position: "relative",
                                        display: "inline-block",
                                    }}
                                >
                                    AI systems
                                    <svg
                                        style={{ position: "absolute", bottom: -6, left: 0, width: "100%" }}
                                        height="6"
                                        viewBox="0 0 200 6"
                                        preserveAspectRatio="none"
                                        fill="none"
                                    >
                                        <path d="M0 5 C50 1, 150 1, 200 5" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                                    </svg>
                                </span>
                                ,
                                <br />
                                <span
                                    style={{
                                        color: "#6366f1",
                                        position: "relative",
                                        display: "inline-block",
                                    }}
                                >
                                    automation workflows
                                    <svg
                                        style={{ position: "absolute", bottom: -6, left: 0, width: "100%" }}
                                        height="6"
                                        viewBox="0 0 200 6"
                                        preserveAspectRatio="none"
                                        fill="none"
                                    >
                                        <path d="M0 5 C50 1, 150 1, 200 5" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                                    </svg>
                                </span>
                                <br />
                                &amp; digital products
                                <br />
                                <span style={{ color: "rgba(255,255,255,0.35)" }}>that scale.</span>
                            </h1>
                        </motion.div>

                        {/* Description */}
                        <motion.p
                            variants={item}
                            style={{
                                fontSize: 18,
                                lineHeight: 1.8,
                                color: "rgba(255,255,255,0.55)",
                                maxWidth: 480,
                                margin: 0,
                            }}
                        >
                            We help startups and businesses build AI agents,
                            automation systems, MVPs and scalable products —
                            from idea to production.
                        </motion.p>

                        {/* CTAs */}
                        <motion.div
                            variants={item}
                            style={{ display: "flex", gap: 16, alignItems: "center" }}
                        >
                            {/* Primary */}
                            <motion.a
                                href="#contact"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 8,
                                    height: 52,
                                    paddingLeft: 28,
                                    paddingRight: 28,
                                    borderRadius: 14,
                                    fontSize: 15,
                                    fontWeight: 600,
                                    background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                                    color: "#ffffff",
                                    textDecoration: "none",
                                    boxShadow: "0 8px 32px rgba(99,102,241,0.35)",
                                    border: "none",
                                }}
                                whileHover={{
                                    y: -2,
                                    scale: 1.02,
                                    boxShadow: "0 14px 40px rgba(99,102,241,0.45)",
                                }}
                                whileTap={{ scale: 0.98, y: 0 }}
                                transition={{ duration: 0.18, ease: "easeOut" }}
                            >
                                Book a Call
                                <ArrowRight size={16} strokeWidth={2.5} />
                            </motion.a>

                            {/* Secondary */}
                            <motion.a
                                href="#work"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 8,
                                    height: 52,
                                    paddingLeft: 24,
                                    paddingRight: 24,
                                    borderRadius: 14,
                                    fontSize: 15,
                                    fontWeight: 500,
                                    background: "transparent",
                                    color: "rgba(255,255,255,0.7)",
                                    textDecoration: "none",
                                    border: "1px solid rgba(255,255,255,0.12)",
                                }}
                                whileHover={{
                                    y: -2,
                                    color: "#ffffff",
                                    borderColor: "rgba(255,255,255,0.3)",
                                    background: "rgba(255,255,255,0.05)",
                                }}
                                whileTap={{ scale: 0.98, y: 0 }}
                                transition={{ duration: 0.18, ease: "easeOut" }}
                            >
                                View Our Work
                                <ArrowRight size={15} strokeWidth={2} style={{ opacity: 0.6 }} />
                            </motion.a>
                        </motion.div>

                        {/* Logo strip */}
                        <motion.div variants={item} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                            <p
                                style={{
                                    fontSize: 12,
                                    fontWeight: 500,
                                    color: "rgba(255,255,255,0.25)",
                                    letterSpacing: "0.1em",
                                    textTransform: "uppercase",
                                    margin: 0,
                                }}
                            >
                                Trusted by teams at
                            </p>
                            <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                                {LOGOS.map((name) => (
                                    <span
                                        key={name}
                                        style={{
                                            fontSize: 14,
                                            fontWeight: 600,
                                            color: "rgba(255,255,255,0.22)",
                                            letterSpacing: "-0.3px",
                                            fontFamily: "inherit",
                                        }}
                                    >
                                        {name}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* ─────────────────────────────────────
              RIGHT — visual
          ───────────────────────────────────── */}
                    <div
                        style={{
                            position: "relative",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        {/* Rotated dashboard */}
                        <div
                            style={{
                                transform: "rotate(-5deg)",
                                transformOrigin: "center center",
                                width: "100%",
                            }}
                        >
                            <DashboardMockup />
                        </div>

                        {/* ── Floating Card 1: +127% Leads Generated ── */}
                        <FloatingCard
                            delay={0.7}
                            floatRange={8}
                            floatDuration={4.5}
                            style={{ bottom: "12%", left: "-6%" }}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 180 }}>
                                <div
                                    style={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: 10,
                                        background: "linear-gradient(135deg, #10b981, #059669)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                    }}
                                >
                                    <TrendingUp size={16} color="#fff" strokeWidth={2.5} />
                                </div>
                                <div>
                                    <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", lineHeight: 1 }}>
                                        +127%
                                    </div>
                                    <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2, fontWeight: 500 }}>
                                        Leads Generated
                                    </div>
                                </div>
                            </div>
                        </FloatingCard>

                        {/* ── Floating Card 2: 1,247 Automations Executed ── */}
                        <FloatingCard
                            delay={0.9}
                            floatRange={12}
                            floatDuration={5.2}
                            style={{ top: "8%", right: "-4%" }}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 200 }}>
                                <div
                                    style={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: 10,
                                        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                        position: "relative",
                                    }}
                                >
                                    <Zap size={16} color="#fff" strokeWidth={2.5} />
                                    <motion.div
                                        animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
                                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                                        style={{
                                            position: "absolute",
                                            inset: 0,
                                            borderRadius: 10,
                                            border: "2px solid #6366f1",
                                        }}
                                    />
                                </div>
                                <div>
                                    <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", lineHeight: 1 }}>
                                        1,247
                                    </div>
                                    <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2, fontWeight: 500 }}>
                                        Automations Executed
                                    </div>
                                </div>
                            </div>
                        </FloatingCard>

                        {/* ── Floating Card 3: 38 hrs Saved ── */}
                        <FloatingCard
                            delay={1.1}
                            floatRange={9}
                            floatDuration={3.8}
                            style={{ bottom: "28%", right: "-8%" }}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 170 }}>
                                <div
                                    style={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: 10,
                                        background: "linear-gradient(135deg, #f59e0b, #d97706)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                    }}
                                >
                                    <Clock size={16} color="#fff" strokeWidth={2.5} />
                                </div>
                                <div>
                                    <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", lineHeight: 1 }}>
                                        38 hrs
                                    </div>
                                    <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2, fontWeight: 500 }}>
                                        Saved per week
                                    </div>
                                </div>
                            </div>
                        </FloatingCard>

                        {/* Decorative dot grid — bottom right corner */}
                        <div
                            style={{
                                position: "absolute",
                                bottom: -20,
                                right: -20,
                                width: 120,
                                height: 120,
                                backgroundImage:
                                    "radial-gradient(circle, rgba(99,102,241,0.25) 1px, transparent 1px)",
                                backgroundSize: "14px 14px",
                                pointerEvents: "none",
                                zIndex: 0,
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Bottom fade into next section */}
            <div
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 120,
                    background: "linear-gradient(to bottom, transparent, #071936)",
                    pointerEvents: "none",
                }}
            />
        </section>
    );
}
