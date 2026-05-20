"use client";

/**
 * sections/Experience.tsx
 * -----------------------
 * Capability proof section — 2×2 card grid.
 * White background, same grid texture as Services/Process.
 * Each card has a JSX-drawn visual, stat/label, and short description.
 * No fake metrics, no fake clients, no stock images.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const BG = "#071936";
const BORDER = "rgba(255,255,255,0.07)";

/* ─── JSX Visuals ────────────────────────────────────────── */

/* Automation run log — like a real workflow execution history */
function WorkflowGraphVisual() {
    const runs = [
        { id: "run_8f2a", trigger: "Webhook · /leads", steps: 5, status: "Success", time: "0.8s" },
        { id: "run_7e1b", trigger: "Schedule · 09:00", steps: 5, status: "Success", time: "1.2s" },
        { id: "run_6d9c", trigger: "Webhook · /leads", steps: 4, status: "Success", time: "0.6s" },
        { id: "run_5c8d", trigger: "Manual trigger", steps: 5, status: "Failed", time: "2.1s" },
        { id: "run_4b7e", trigger: "Webhook · /leads", steps: 5, status: "Success", time: "0.9s" },
    ];

    return (
        <div style={{ width: "100%", height: "100%", background: BG, borderRadius: 14, overflow: "hidden", display: "flex", flexDirection: "column", padding: "10px 12px", gap: 7 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
                <span style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.07em" }}>EXECUTION HISTORY</span>
                <span style={{ fontSize: 8, color: "rgba(255,255,255,0.2)" }}>Last 24h</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1.2fr 2fr 0.6fr 1fr 0.8fr", gap: 4, flexShrink: 0 }}>
                {["Run ID", "Trigger", "Steps", "Status", "Time"].map(h => (
                    <span key={h} style={{ fontSize: 7.5, color: "rgba(255,255,255,0.25)", fontWeight: 600, letterSpacing: "0.04em" }}>{h}</span>
                ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
                {runs.map((r) => (
                    <div key={r.id} style={{ display: "grid", gridTemplateColumns: "1.2fr 2fr 0.6fr 1fr 0.8fr", gap: 4, padding: "4px 5px", borderRadius: 6, background: "rgba(255,255,255,0.02)", border: `1px solid ${BORDER}`, alignItems: "center" }}>
                        <span style={{ fontSize: 7.5, color: "rgba(255,255,255,0.3)", fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.id}</span>
                        <span style={{ fontSize: 8, color: "rgba(255,255,255,0.6)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.trigger}</span>
                        <span style={{ fontSize: 8, color: "rgba(255,255,255,0.4)", textAlign: "center" }}>{r.steps}</span>
                        <span style={{ fontSize: 7.5, padding: "1px 5px", borderRadius: 4, background: r.status === "Success" ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)", color: r.status === "Success" ? "#10b981" : "#ef4444", fontWeight: 600, width: "fit-content" }}>{r.status}</span>
                        <span style={{ fontSize: 7.5, color: "rgba(255,255,255,0.3)", fontFamily: "monospace" }}>{r.time}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* App screen: nav + content area, cropped viewport */
function ProductDashVisual() {
    const navItems = ["Overview", "Users", "Billing", "API", "Settings"];
    const stats = [
        { label: "Active users", value: "1,284", change: "+12 today" },
        { label: "MRR", value: "$8,400", change: "+$320 mo" },
        { label: "Open tickets", value: "7", change: "2 urgent" },
    ];

    return (
        <div style={{ width: "100%", height: "100%", background: BG, borderRadius: 14, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            {/* Top nav */}
            <div style={{ height: 36, background: "rgba(0,0,0,0.3)", borderBottom: `1px solid ${BORDER}`, display: "flex", alignItems: "center", paddingLeft: 12, paddingRight: 12, gap: 0, flexShrink: 0 }}>
                <div style={{ width: 20, height: 20, borderRadius: 5, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", marginRight: 12 }} />
                {navItems.map((n, i) => (
                    <div key={n} style={{ padding: "0 10px", height: "100%", display: "flex", alignItems: "center", borderBottom: i === 0 ? "2px solid #6366f1" : "2px solid transparent" }}>
                        <span style={{ fontSize: 9, fontWeight: i === 0 ? 600 : 400, color: i === 0 ? "#fff" : "rgba(255,255,255,0.35)" }}>{n}</span>
                    </div>
                ))}
            </div>

            {/* Content */}
            <div style={{ flex: 1, minHeight: 0, padding: "12px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.8)", flexShrink: 0 }}>Overview</span>
                <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                    {stats.map((s) => (
                        <div key={s.label} style={{ flex: 1, background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "8px 10px", border: `1px solid ${BORDER}` }}>
                            <div style={{ fontSize: 7.5, color: "rgba(255,255,255,0.35)", marginBottom: 4 }}>{s.label}</div>
                            <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", lineHeight: 1 }}>{s.value}</div>
                            <div style={{ fontSize: 7.5, color: "rgba(255,255,255,0.3)", marginTop: 3 }}>{s.change}</div>
                        </div>
                    ))}
                </div>
                {/* Placeholder chart area — cropped */}
                <div style={{ flex: 1, minHeight: 0, background: "rgba(255,255,255,0.02)", borderRadius: 8, border: `1px solid ${BORDER}`, padding: "8px 10px", overflow: "hidden" }}>
                    <div style={{ fontSize: 8, color: "rgba(255,255,255,0.3)", marginBottom: 6 }}>User signups · last 30 days</div>
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: "calc(100% - 20px)" }}>
                        {[30, 45, 38, 55, 48, 62, 58, 70, 65, 80, 74, 88, 82, 76, 90].map((h, i) => (
                            <div key={i} style={{ flex: 1, height: `${h}%`, borderRadius: "2px 2px 0 0", background: i === 14 ? "#6366f1" : "rgba(99,102,241,0.25)" }} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

/* Agent chat + tool call panel */
function NodeNetworkVisual() {
    const messages = [
        { role: "user", text: "Qualify the lead from form submission #482" },
        { role: "agent", text: "Fetching lead data...", tool: true },
        { role: "agent", text: "Score: 87/100. High intent. Routing to sales." },
        { role: "user", text: "Add to CRM and send intro email" },
        { role: "agent", text: "Done — CRM updated, email queued ✓" },
    ];
    const tools = [
        { name: "get_lead_data", status: "done" },
        { name: "score_lead", status: "done" },
        { name: "update_crm", status: "done" },
        { name: "send_email", status: "done" },
    ];

    return (
        <div style={{ width: "100%", height: "100%", background: BG, borderRadius: 14, overflow: "hidden", display: "flex", gap: 0 }}>
            {/* Chat */}
            <div style={{ flex: 1, minWidth: 0, padding: "10px 10px", display: "flex", flexDirection: "column", gap: 6, borderRight: `1px solid ${BORDER}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 5, flexShrink: 0, marginBottom: 2 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981" }} />
                    <span style={{ fontSize: 8.5, fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>Lead Qualifier Agent</span>
                </div>
                {messages.map((m, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                        <div style={{
                            maxWidth: "85%", padding: "5px 8px",
                            borderRadius: m.role === "user" ? "8px 8px 2px 8px" : "8px 8px 8px 2px",
                            background: m.role === "user" ? "rgba(99,102,241,0.2)" : m.tool ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.06)",
                            border: m.tool ? `1px dashed ${BORDER}` : "none",
                            fontSize: 8.5, lineHeight: 1.4,
                            color: m.role === "user" ? "#c7d2fe" : "rgba(255,255,255,0.65)",
                            fontStyle: m.tool ? "italic" : "normal",
                        }}>
                            {m.text}
                        </div>
                    </div>
                ))}
            </div>

            {/* Tool calls */}
            <div style={{ width: 90, flexShrink: 0, padding: "10px 8px", display: "flex", flexDirection: "column", gap: 5 }}>
                <span style={{ fontSize: 7.5, fontWeight: 700, color: "rgba(255,255,255,0.25)", letterSpacing: "0.06em" }}>TOOLS</span>
                {tools.map((t) => (
                    <div key={t.name} style={{ background: "rgba(255,255,255,0.03)", borderRadius: 6, padding: "4px 6px", border: `1px solid ${BORDER}` }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#10b981", flexShrink: 0 }} />
                            <span style={{ fontSize: 7.5, color: "rgba(255,255,255,0.5)", fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.name}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* Kanban board + deploy status */
function PipelineFlowVisual() {
    const cols = [
        { label: "Backlog", color: "#64748b", cards: ["Auth flow", "API rate limiting"] },
        { label: "In Progress", color: "#0ea5e9", cards: ["Dashboard UI", "Stripe webhooks"] },
        { label: "Review", color: "#f59e0b", cards: ["Email templates"] },
        { label: "Done", color: "#10b981", cards: ["DB schema", "CI/CD setup", "Auth"] },
    ];
    const deploys = [
        { branch: "main", status: "Deployed", sha: "a3f2c1" },
        { branch: "feat/ui", status: "Building", sha: "b8e4d2" },
    ];

    return (
        <div style={{ width: "100%", height: "100%", background: BG, borderRadius: 14, overflow: "hidden", display: "flex", flexDirection: "column", padding: "10px 12px", gap: 8 }}>
            {/* Kanban */}
            <div style={{ display: "flex", gap: 6, flex: 1, minHeight: 0 }}>
                {cols.map((col) => (
                    <div key={col.label} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
                            <div style={{ width: 5, height: 5, borderRadius: "50%", background: col.color }} />
                            <span style={{ fontSize: 7.5, fontWeight: 600, color: "rgba(255,255,255,0.4)" }}>{col.label}</span>
                        </div>
                        {col.cards.map((c) => (
                            <div key={c} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 5, padding: "4px 6px", border: `1px solid ${BORDER}` }}>
                                <span style={{ fontSize: 8, color: "rgba(255,255,255,0.6)", lineHeight: 1.3, display: "block" }}>{c}</span>
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            {/* Deploy strip */}
            <div style={{ flexShrink: 0, borderTop: `1px solid ${BORDER}`, paddingTop: 7, display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontSize: 7.5, fontWeight: 700, color: "rgba(255,255,255,0.25)", letterSpacing: "0.06em" }}>DEPLOYMENTS</span>
                {deploys.map((d) => (
                    <div key={d.branch} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                        <div style={{ width: 5, height: 5, borderRadius: "50%", background: d.status === "Deployed" ? "#10b981" : "#f59e0b", flexShrink: 0 }} />
                        <span style={{ fontSize: 8.5, color: "rgba(255,255,255,0.6)", fontFamily: "monospace" }}>{d.branch}</span>
                        <span style={{ fontSize: 7.5, color: "rgba(255,255,255,0.25)", fontFamily: "monospace" }}>{d.sha}</span>
                        <span style={{ marginLeft: "auto", fontSize: 7.5, color: d.status === "Deployed" ? "#10b981" : "#f59e0b", fontWeight: 600 }}>{d.status}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─── Card data ──────────────────────────────────────────── */
const CARDS = [
    {
        stat: "10+",
        label: "AI automation systems built",
        description:
            "From lead qualification agents to full workflow automation — we've shipped AI systems that run 24/7.",
        Visual: WorkflowGraphVisual,
        delay: 0,
    },
    {
        stat: "4+",
        label: "MVPs shipped",
        description:
            "Full-stack products taken from zero to production. Auth, billing, analytics — built to scale.",
        Visual: ProductDashVisual,
        delay: 0.08,
    },
    {
        stat: "AI Agents",
        label: "Voice · RAG · Automation",
        description:
            "Conversational agents, retrieval systems and autonomous pipelines across multiple industries.",
        Visual: NodeNetworkVisual,
        delay: 0.14,
    },
    {
        stat: "End-to-end",
        label: "Idea → Build → Deploy",
        description:
            "We own the full delivery — architecture, engineering, deployment and handoff. No handoffs to strangers.",
        Visual: PipelineFlowVisual,
        delay: 0.2,
    },
];

/* ─── Section ────────────────────────────────────────────── */
export default function Experience() {
    const headerRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const headerInView = useInView(headerRef, { once: true, amount: 0.4 });
    const gridInView = useInView(gridRef, { once: true, amount: 0.1 });

    return (
        <section
            style={{
                background: "#f8fafc",
                paddingTop: 120,
                paddingBottom: 120,
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Grid texture */}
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
                {/* ── Header ── */}
                <motion.div
                    ref={headerRef}
                    style={{
                        display: "flex",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        gap: 48,
                        marginBottom: 72,
                        flexWrap: "wrap",
                    }}
                >
                    {/* Left */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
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
                            Experience
                        </motion.p>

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
                            Built through{" "}
                            <span style={{ color: "#6366f1" }}>real products.</span>
                        </motion.h2>
                    </div>

                    {/* Right */}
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
                        From AI agents and automation workflows to SaaS MVPs and scalable
                        systems — we focus on shipping fast and solving practical problems.
                    </motion.p>
                </motion.div>

                {/* ── 2×2 Grid ── */}
                <div
                    ref={gridRef}
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, 1fr)",
                        gap: 28,
                    }}
                >
                    {CARDS.map((card) => {
                        const { Visual } = card;
                        return (
                            <motion.div
                                key={card.label}
                                initial={{ opacity: 0, y: 28 }}
                                animate={gridInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.55, delay: card.delay, ease: EASE }}
                                whileHover={{
                                    y: -8,
                                    scale: 1.02,
                                    boxShadow: "0px 28px 64px rgba(0,0,0,0.10)",
                                }}
                                style={{
                                    background: "#ffffff",
                                    borderRadius: 28,
                                    padding: 32,
                                    border: "1px solid rgba(15,23,42,0.06)",
                                    boxShadow: "0px 4px 24px rgba(0,0,0,0.04)",
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 20,
                                    cursor: "default",
                                    transition: "box-shadow 0.3s ease",
                                }}
                            >
                                {/* Visual */}
                                <div
                                    style={{
                                        height: 180,
                                        borderRadius: 14,
                                        overflow: "hidden",
                                        flexShrink: 0,
                                    }}
                                >
                                    <Visual />
                                </div>

                                {/* Stat + label */}
                                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                                    <div
                                        style={{
                                            fontSize: 32,
                                            fontWeight: 800,
                                            color: "#0f172a",
                                            lineHeight: 1,
                                            letterSpacing: "-0.5px",
                                        }}
                                    >
                                        {card.stat}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: 13,
                                            fontWeight: 600,
                                            color: "#6366f1",
                                            letterSpacing: "0.02em",
                                        }}
                                    >
                                        {card.label}
                                    </div>
                                </div>

                                {/* Description */}
                                <p
                                    style={{
                                        fontSize: 14,
                                        lineHeight: 1.7,
                                        color: "#64748b",
                                        margin: 0,
                                    }}
                                >
                                    {card.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
