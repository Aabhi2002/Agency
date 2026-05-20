"use client";

/**
 * sections/CTA.tsx
 * ----------------
 * Final conversion section — dark navy, asymmetric split.
 * Left: label + headline + subtext + CTAs + feature pills.
 * Right: floating dashboard fragment, rotated -6deg, soft purple glow.
 * Linear / Vercel editorial feel — no fake metrics, no testimonials.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ─── Dashboard fragment visual ─────────────────────────── */
function DashboardFragment() {
    const rows = [
        { name: "Lead Qualifier Agent", status: "Running", last: "just now", ok: true },
        { name: "Email Sequence Bot", status: "Running", last: "2m ago", ok: true },
        { name: "CRM Enrichment", status: "Idle", last: "18m ago", ok: false },
        { name: "Webhook Processor", status: "Running", last: "just now", ok: true },
        { name: "Slack Notifier", status: "Running", last: "4m ago", ok: true },
    ];

    return (
        <div
            style={{
                width: 480,
                background: "#0b1635",
                borderRadius: 16,
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 40px 100px rgba(0,0,0,0.4)",
            }}
        >
            {/* Browser chrome */}
            <div style={{
                height: 38,
                background: "#0f1e3d",
                display: "flex",
                alignItems: "center",
                paddingLeft: 14,
                paddingRight: 14,
                gap: 7,
                borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}>
                {["#ff5f57", "#febc2e", "#28c840"].map(c => (
                    <div key={c} style={{ width: 9, height: 9, borderRadius: "50%", background: c }} />
                ))}
                <div style={{
                    flex: 1, height: 20, background: "rgba(255,255,255,0.05)",
                    borderRadius: 5, marginLeft: 10, marginRight: 10,
                    display: "flex", alignItems: "center", paddingLeft: 10, gap: 6,
                }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#28c840" }} />
                    <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", fontFamily: "monospace" }}>
                        app.agency.ai / automations
                    </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "3px 8px", borderRadius: 5, background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.2)" }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 5px #10b981" }} />
                    <span style={{ fontSize: 8, fontWeight: 600, color: "#10b981" }}>LIVE</span>
                </div>
            </div>

            {/* Content */}
            <div style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
                {/* Page header */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.85)" }}>Automations</span>
                    <div style={{ display: "flex", gap: 6 }}>
                        <div style={{ fontSize: 9, padding: "4px 10px", borderRadius: 6, background: "rgba(99,102,241,0.15)", color: "#818cf8", fontWeight: 600, border: "1px solid rgba(99,102,241,0.2)" }}>
                            + New workflow
                        </div>
                    </div>
                </div>

                {/* Table header */}
                <div style={{ display: "grid", gridTemplateColumns: "2.5fr 1fr 1fr", gap: 8 }}>
                    {["Workflow", "Status", "Last run"].map(h => (
                        <span key={h} style={{ fontSize: 8, color: "rgba(255,255,255,0.25)", fontWeight: 600, letterSpacing: "0.06em" }}>{h}</span>
                    ))}
                </div>

                {/* Rows */}
                {rows.map((r, i) => (
                    <div key={r.name} style={{
                        display: "grid", gridTemplateColumns: "2.5fr 1fr 1fr", gap: 8,
                        padding: "8px 10px", borderRadius: 8,
                        background: i === 0 ? "rgba(99,102,241,0.07)" : "rgba(255,255,255,0.02)",
                        border: `1px solid ${i === 0 ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.04)"}`,
                        alignItems: "center",
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <div style={{ width: 22, height: 22, borderRadius: 6, background: "rgba(99,102,241,0.15)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#6366f1" }} />
                            </div>
                            <span style={{ fontSize: 10, fontWeight: 500, color: "rgba(255,255,255,0.75)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.name}</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                            <div style={{ width: 5, height: 5, borderRadius: "50%", background: r.ok ? "#10b981" : "#64748b" }} />
                            <span style={{ fontSize: 9, color: r.ok ? "#10b981" : "#64748b" }}>{r.status}</span>
                        </div>
                        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)" }}>{r.last}</span>
                    </div>
                ))}

                {/* Bottom stat strip */}
                <div style={{ display: "flex", gap: 8, paddingTop: 4, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                    {[
                        { label: "Active", value: "4", color: "#10b981" },
                        { label: "Runs today", value: "284", color: "#6366f1" },
                        { label: "Avg time", value: "0.9s", color: "#0ea5e9" },
                    ].map((s) => (
                        <div key={s.label} style={{ flex: 1, background: "rgba(255,255,255,0.03)", borderRadius: 7, padding: "6px 8px", border: "1px solid rgba(255,255,255,0.05)" }}>
                            <div style={{ fontSize: 7.5, color: "rgba(255,255,255,0.3)", marginBottom: 2 }}>{s.label}</div>
                            <div style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.value}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

/* ─── Section ────────────────────────────────────────────── */
export default function CTA() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.15 });

    return (
        <section
            style={{
                background: "#071936",
                paddingTop: 140,
                paddingBottom: 140,
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Grid texture */}
            <div style={{
                position: "absolute", inset: 0,
                backgroundImage: "linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
                pointerEvents: "none",
            }} />

            {/* Soft purple glow — behind the visual */}
            <div style={{
                position: "absolute",
                top: "10%",
                right: "-5%",
                width: 600,
                height: 600,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
                pointerEvents: "none",
            }} />

            <div
                ref={ref}
                style={{
                    maxWidth: 1400,
                    margin: "0 auto",
                    paddingLeft: 32,
                    paddingRight: 32,
                    position: "relative",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 80,
                    alignItems: "center",
                }}
            >
                {/* ── Left: copy ── */}
                <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                    {/* Label */}
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, ease: EASE }}
                        style={{
                            fontSize: 11,
                            fontWeight: 700,
                            letterSpacing: "0.14em",
                            textTransform: "uppercase",
                            color: "#6366f1",
                            margin: 0,
                        }}
                    >
                        Start a project
                    </motion.p>

                    {/* Headline */}
                    <motion.h2
                        initial={{ opacity: 0, y: 24 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
                        style={{
                            fontSize: 56,
                            fontWeight: 700,
                            lineHeight: 1.05,
                            letterSpacing: "-1.5px",
                            color: "#ffffff",
                            margin: 0,
                            maxWidth: 620,
                        }}
                    >
                        Let&apos;s build something{" "}
                        <span style={{ color: "#6366f1" }}>that actually ships.</span>
                    </motion.h2>

                    {/* Subtext */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
                        style={{
                            fontSize: 18,
                            lineHeight: 1.75,
                            color: "rgba(255,255,255,0.5)",
                            margin: 0,
                            maxWidth: 480,
                        }}
                    >
                        AI agents, MVPs, SaaS products and automation systems —
                        from idea to production.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
                        style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}
                    >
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
                            }}
                            whileHover={{ y: -2, scale: 1.02, boxShadow: "0 14px 40px rgba(99,102,241,0.45)" }}
                            whileTap={{ scale: 0.98, y: 0 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                        >
                            Book a Call
                            <ArrowRight size={16} strokeWidth={2.5} />
                        </motion.a>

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
                                color: "rgba(255,255,255,0.65)",
                                textDecoration: "none",
                                border: "1px solid rgba(255,255,255,0.12)",
                            }}
                            whileHover={{ y: -2, color: "#ffffff", borderColor: "rgba(255,255,255,0.28)", background: "rgba(255,255,255,0.04)" }}
                            whileTap={{ scale: 0.98, y: 0 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                        >
                            View Case Studies
                            <ArrowRight size={15} strokeWidth={2} style={{ opacity: 0.6 }} />
                        </motion.a>
                    </motion.div>

                    {/* Feature pills */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
                        style={{ display: "flex", gap: 10, flexWrap: "wrap" }}
                    >
                        {[
                            { icon: "⚡", label: "Fast MVP execution" },
                            { icon: "🤖", label: "AI systems & automation" },
                            { icon: "🚀", label: "Production-ready delivery" },
                        ].map((pill) => (
                            <div
                                key={pill.label}
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 6,
                                    padding: "7px 14px",
                                    borderRadius: 999,
                                    background: "rgba(255,255,255,0.05)",
                                    border: "1px solid rgba(255,255,255,0.08)",
                                    fontSize: 13,
                                    color: "rgba(255,255,255,0.6)",
                                    fontWeight: 500,
                                }}
                            >
                                <span style={{ fontSize: 14 }}>{pill.icon}</span>
                                {pill.label}
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* ── Right: floating dashboard ── */}
                <div
                    style={{
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, x: 40, rotate: -6 }}
                        animate={inView ? { opacity: 1, x: 0, rotate: -6 } : {}}
                        transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
                        whileHover={{ y: -8, rotate: -4 }}
                        style={{
                            transformOrigin: "center center",
                            /* Allow overflow so the rotated card bleeds past the column edge */
                            position: "relative",
                            zIndex: 1,
                        }}
                    >
                        <DashboardFragment />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
