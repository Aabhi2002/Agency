"use client";

/**
 * hero/DashboardMockup.tsx
 * ------------------------
 * AI Workflow Dashboard — browser chrome frame.
 * Shows a lead-to-CRM automation pipeline with live agent status.
 * Rotated -5deg by parent. Slow continuous float animation.
 */

import { motion } from "framer-motion";

const PIPELINE_STEPS = [
    { label: "Lead Capture", color: "#6366f1", status: "Active", count: "1,247" },
    { label: "Qualification", color: "#8b5cf6", status: "Active", count: "843" },
    { label: "AI Agent", color: "#10b981", status: "Running", count: "312" },
    { label: "CRM Sync", color: "#0ea5e9", status: "Active", count: "298" },
    { label: "Follow-up", color: "#f59e0b", status: "Scheduled", count: "186" },
];

const AGENT_ROWS = [
    { name: "Lead Qualifier Agent", status: "Active", runs: "1,204", success: "94%" },
    { name: "Email Automation", status: "Active", runs: "847", success: "88%" },
    { name: "CRM Enrichment Bot", status: "Active", runs: "631", success: "97%" },
    { name: "Follow-up Sequencer", status: "Scheduled", runs: "186", success: "91%" },
];

export default function DashboardMockup() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: "100%", position: "relative" }}
        >
            {/* Slow float wrapper */}
            <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
                {/* Browser chrome */}
                <div
                    style={{
                        borderRadius: 16,
                        overflow: "hidden",
                        boxShadow: "0px 40px 100px rgba(0,0,0,0.35), 0px 0px 0px 1px rgba(255,255,255,0.08)",
                        background: "#0f1729",
                    }}
                >
                    {/* Browser top bar */}
                    <div
                        style={{
                            height: 40,
                            background: "#1a2540",
                            display: "flex",
                            alignItems: "center",
                            paddingLeft: 16,
                            paddingRight: 16,
                            gap: 8,
                            borderBottom: "1px solid rgba(255,255,255,0.06)",
                        }}
                    >
                        <div style={{ display: "flex", gap: 6 }}>
                            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                                <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                            ))}
                        </div>
                        {/* URL bar */}
                        <div
                            style={{
                                flex: 1,
                                height: 22,
                                background: "rgba(255,255,255,0.06)",
                                borderRadius: 6,
                                marginLeft: 12,
                                marginRight: 12,
                                display: "flex",
                                alignItems: "center",
                                paddingLeft: 10,
                                gap: 6,
                            }}
                        >
                            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#28c840" }} />
                            <span style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", fontFamily: "monospace" }}>
                                app.agency.ai / workflows / lead-pipeline
                            </span>
                        </div>
                        {/* Live badge */}
                        <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "3px 8px", borderRadius: 6, background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.25)" }}>
                            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 5px #10b981" }} />
                            <span style={{ fontSize: 8, fontWeight: 600, color: "#10b981", letterSpacing: "0.05em" }}>LIVE</span>
                        </div>
                    </div>

                    {/* Dashboard body */}
                    <div style={{ display: "flex", height: 420 }}>
                        {/* Sidebar */}
                        <div
                            style={{
                                width: 52,
                                background: "#111827",
                                borderRight: "1px solid rgba(255,255,255,0.05)",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                paddingTop: 16,
                                gap: 12,
                            }}
                        >
                            <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", marginBottom: 8 }} />
                            {[1, 1, 0.4, 0.4, 0.4].map((op, i) => (
                                <div key={i} style={{ width: 28, height: 28, borderRadius: 8, background: op === 1 ? "rgba(99,102,241,0.2)" : "rgba(255,255,255,0.04)", opacity: op }} />
                            ))}
                        </div>

                        {/* Main content */}
                        <div style={{ flex: 1, padding: "14px 16px", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>

                            {/* Header row */}
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <div>
                                    <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.9)", letterSpacing: "-0.2px" }}>
                                        AI Workflow Dashboard
                                    </div>
                                    <div style={{ fontSize: 8, color: "rgba(255,255,255,0.35)", marginTop: 1 }}>
                                        Lead Capture → Qualification → AI Agent → CRM → Follow-up
                                    </div>
                                </div>
                                <div style={{ fontSize: 8, color: "rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.05)", padding: "3px 8px", borderRadius: 5 }}>
                                    Last 30 days
                                </div>
                            </div>

                            {/* Pipeline flow — horizontal steps with connectors */}
                            <div
                                style={{
                                    background: "rgba(255,255,255,0.03)",
                                    borderRadius: 10,
                                    border: "1px solid rgba(255,255,255,0.05)",
                                    padding: "10px 12px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 0,
                                }}
                            >
                                {PIPELINE_STEPS.map((step, i) => (
                                    <div key={step.label} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                                        {/* Step node */}
                                        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                                            {/* Icon circle */}
                                            <div
                                                style={{
                                                    width: 28,
                                                    height: 28,
                                                    borderRadius: "50%",
                                                    background: `${step.color}20`,
                                                    border: `1.5px solid ${step.color}60`,
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    position: "relative",
                                                }}
                                            >
                                                <div style={{ width: 8, height: 8, borderRadius: "50%", background: step.color }} />
                                                {/* Pulse on AI Agent */}
                                                {i === 2 && (
                                                    <motion.div
                                                        animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                                                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                                                        style={{ position: "absolute", inset: -2, borderRadius: "50%", border: `1px solid ${step.color}` }}
                                                    />
                                                )}
                                            </div>
                                            <div style={{ fontSize: 7.5, fontWeight: 600, color: "rgba(255,255,255,0.7)", textAlign: "center", lineHeight: 1.2 }}>
                                                {step.label}
                                            </div>
                                            <div style={{ fontSize: 9, fontWeight: 700, color: step.color }}>{step.count}</div>
                                            <div
                                                style={{
                                                    fontSize: 7,
                                                    padding: "1px 5px",
                                                    borderRadius: 3,
                                                    background: step.status === "Running" ? `${step.color}25` : step.status === "Active" ? "rgba(16,185,129,0.15)" : "rgba(245,158,11,0.15)",
                                                    color: step.status === "Running" ? step.color : step.status === "Active" ? "#10b981" : "#f59e0b",
                                                    fontWeight: 600,
                                                }}
                                            >
                                                {step.status}
                                            </div>
                                        </div>
                                        {/* Connector arrow */}
                                        {i < PIPELINE_STEPS.length - 1 && (
                                            <div style={{ display: "flex", alignItems: "center", flexShrink: 0, paddingBottom: 16 }}>
                                                <svg width="16" height="8" viewBox="0 0 16 8" fill="none">
                                                    <path d="M0 4H13M10 1l3 3-3 3" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Agent table */}
                            <div
                                style={{
                                    flex: 1,
                                    background: "rgba(255,255,255,0.03)",
                                    borderRadius: 10,
                                    border: "1px solid rgba(255,255,255,0.05)",
                                    overflow: "hidden",
                                }}
                            >
                                {/* Table header */}
                                <div
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "2.5fr 1fr 1fr 1fr",
                                        padding: "6px 12px",
                                        borderBottom: "1px solid rgba(255,255,255,0.05)",
                                        background: "rgba(255,255,255,0.02)",
                                    }}
                                >
                                    {["Agent", "Status", "Runs", "Success"].map((h) => (
                                        <div key={h} style={{ fontSize: 8, color: "rgba(255,255,255,0.3)", fontWeight: 600, letterSpacing: "0.06em" }}>
                                            {h}
                                        </div>
                                    ))}
                                </div>
                                {AGENT_ROWS.map((row, i) => (
                                    <div
                                        key={i}
                                        style={{
                                            display: "grid",
                                            gridTemplateColumns: "2.5fr 1fr 1fr 1fr",
                                            padding: "7px 12px",
                                            borderBottom: i < AGENT_ROWS.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                                            background: i === 0 ? "rgba(99,102,241,0.05)" : "transparent",
                                            alignItems: "center",
                                        }}
                                    >
                                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                            <div style={{ width: 18, height: 18, borderRadius: 5, background: "rgba(99,102,241,0.2)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#6366f1" }} />
                                            </div>
                                            <span style={{ fontSize: 9, color: "rgba(255,255,255,0.75)", fontWeight: 500 }}>{row.name}</span>
                                        </div>
                                        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                            <div style={{ width: 5, height: 5, borderRadius: "50%", background: row.status === "Active" ? "#10b981" : "#f59e0b" }} />
                                            <span style={{ fontSize: 8, color: row.status === "Active" ? "#10b981" : "#f59e0b" }}>{row.status}</span>
                                        </div>
                                        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.5)" }}>{row.runs}</div>
                                        <div style={{ fontSize: 9, color: "#10b981", fontWeight: 600 }}>{row.success}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Bottom stat strip */}
                            <div style={{ display: "flex", gap: 8 }}>
                                {[
                                    { label: "Total Automations", value: "1,247", color: "#6366f1" },
                                    { label: "Hours Saved", value: "38 hrs", color: "#10b981" },
                                    { label: "Leads Generated", value: "+127%", color: "#f59e0b" },
                                ].map((s) => (
                                    <div
                                        key={s.label}
                                        style={{
                                            flex: 1,
                                            background: "rgba(255,255,255,0.04)",
                                            borderRadius: 8,
                                            padding: "8px 10px",
                                            border: "1px solid rgba(255,255,255,0.06)",
                                            borderTop: `2px solid ${s.color}`,
                                        }}
                                    >
                                        <div style={{ fontSize: 8, color: "rgba(255,255,255,0.35)", marginBottom: 3 }}>{s.label}</div>
                                        <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", lineHeight: 1 }}>{s.value}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
