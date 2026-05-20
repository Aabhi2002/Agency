"use client";

/**
 * Layer3Preview.tsx
 * -----------------
 * Right 45% — dynamic preview panel.
 * Changes instantly on sub-item hover.
 * Left side: badge, title, description, bullets, CTA.
 * Right side: JSX mockup + 3 floating metric cards.
 */

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { PreviewContent, PreviewVisualType } from "./menuData";
import { previewContents } from "./menuData";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Layer3PreviewProps {
    activePreviewId: string;
}

/* ─────────────────────────────────────────────────────────────
   JSX Mockups
───────────────────────────────────────────────────────────── */

function WorkflowMockup({ accent }: { accent: string }) {
    const steps = [
        { label: "Trigger received", done: true },
        { label: "Classify intent", done: true },
        { label: "Enrich data", done: true },
        { label: "Route to agent", active: true },
        { label: "Send notification", done: false },
    ];
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {steps.map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div
                        style={{
                            width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                            background: s.done ? `${accent}20` : s.active ? accent : "rgba(255,255,255,0.06)",
                            border: `1px solid ${s.done ? `${accent}40` : s.active ? accent : "rgba(255,255,255,0.1)"}`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                        }}
                    >
                        {s.done ? (
                            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                                <path d="M2 6l3 3 5-5" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        ) : (
                            <div style={{ width: 5, height: 5, borderRadius: "50%", background: s.active ? "#fff" : "rgba(255,255,255,0.2)" }} />
                        )}
                    </div>
                    <div style={{ flex: 1, height: 20, borderRadius: 5, background: s.active ? `${accent}15` : "rgba(255,255,255,0.04)", display: "flex", alignItems: "center", paddingLeft: 8 }}>
                        <span style={{ fontSize: 10, color: s.active ? "#fff" : s.done ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.25)", fontWeight: s.active ? 600 : 400 }}>
                            {s.label}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}

function DashboardMockup({ accent }: { accent: string }) {
    const bars = [35, 55, 42, 70, 62, 85, 78];
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", gap: 6 }}>
                {[["MRR", "$42k"], ["Users", "8.2k"], ["Churn", "1.1%"]].map(([l, v], i) => (
                    <div key={l} style={{ flex: 1, background: "rgba(255,255,255,0.05)", borderRadius: 8, padding: "8px 10px", borderLeft: i === 0 ? `2px solid ${accent}` : "none" }}>
                        <div style={{ fontSize: 8, color: "rgba(255,255,255,0.35)", marginBottom: 2 }}>{l}</div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{v}</div>
                    </div>
                ))}
            </div>
            <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "8px 8px 4px", display: "flex", alignItems: "flex-end", gap: 4, height: 56 }}>
                {bars.map((h, i) => (
                    <div key={i} style={{ flex: 1, height: `${h}%`, borderRadius: "3px 3px 0 0", background: i === bars.length - 1 ? accent : `${accent}35` }} />
                ))}
            </div>
        </div>
    );
}

function ChatMockup({ accent }: { accent: string }) {
    const msgs = [
        { role: "user", text: "What's my order status?" },
        { role: "ai", text: "Order #4821 ships tomorrow ✓" },
        { role: "user", text: "Can I change the address?" },
        { role: "ai", text: "Done — address updated ✓" },
    ];
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 5px #10b981" }} />
                <span style={{ fontSize: 9, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em" }}>AI ASSISTANT · ONLINE</span>
            </div>
            {msgs.map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                    <div style={{
                        maxWidth: "82%", padding: "6px 10px",
                        borderRadius: m.role === "user" ? "10px 10px 3px 10px" : "10px 10px 10px 3px",
                        background: m.role === "user" ? `${accent}28` : "rgba(255,255,255,0.07)",
                        fontSize: 10, lineHeight: 1.4,
                        color: m.role === "user" ? "#c7d2fe" : "rgba(255,255,255,0.7)",
                    }}>
                        {m.text}
                    </div>
                </div>
            ))}
        </div>
    );
}

function VoiceMockup({ accent }: { accent: string }) {
    const bars = [4, 8, 12, 18, 14, 9, 16, 22, 15, 10, 18, 12, 7, 13, 9];
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "center", paddingTop: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 3, height: 44 }}>
                {bars.map((h, i) => (
                    <div key={i} style={{ width: 3, height: h * 1.8, borderRadius: 2, background: i % 3 === 0 ? accent : `${accent}45` }} />
                ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 6px #10b981" }} />
                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.5)" }}>Listening · 0:04</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 8, padding: "7px 12px", width: "100%", textAlign: "center" }}>
                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.55)", fontStyle: "italic" }}>&ldquo;Book a demo for next Tuesday at 2pm&rdquo;</span>
            </div>
        </div>
    );
}

function CodeMockup({ accent }: { accent: string }) {
    return (
        <div style={{ background: "#0d1117", borderRadius: 10, padding: 12, fontFamily: "monospace" }}>
            <div style={{ display: "flex", gap: 5, marginBottom: 8 }}>
                {["#ff5f57", "#febc2e", "#28c840"].map(c => (
                    <div key={c} style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
                ))}
            </div>
            {[
                [{ t: "const ", c: "#c792ea" }, { t: "client", c: "#82aaff" }, { t: " = new ", c: "#89ddff" }, { t: "APIClient()", c: "#c3e88d" }],
                [{ t: "await ", c: "#89ddff" }, { t: "client.", c: "#fff" }, { t: "connect", c: "#82aaff" }, { t: "(endpoints)", c: "#c3e88d" }],
                [{ t: "// ✓ ", c: "#546e7a" }, { t: "14 endpoints synced", c: accent }],
                [{ t: "return ", c: "#c792ea" }, { t: "{ status: ", c: "#fff" }, { t: "'ok'", c: "#c3e88d" }, { t: " }", c: "#fff" }],
            ].map((line, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 3 }}>
                    <span style={{ fontSize: 8, color: "rgba(255,255,255,0.15)", minWidth: 12 }}>{i + 1}</span>
                    <span style={{ fontSize: 9 }}>{line.map((tok, j) => <span key={j} style={{ color: tok.c }}>{tok.t}</span>)}</span>
                </div>
            ))}
        </div>
    );
}

function CloudMockup({ accent }: { accent: string }) {
    const nodes = [
        { label: "Load Balancer", x: 50, y: 8 },
        { label: "App ×3", x: 22, y: 45 },
        { label: "Cache", x: 50, y: 45 },
        { label: "DB Cluster", x: 78, y: 45 },
        { label: "CDN Edge", x: 50, y: 85 },
    ];
    const edges = [[0, 1], [0, 2], [0, 3], [1, 4], [2, 4], [3, 4]];
    return (
        <div style={{ position: "relative", height: 100 }}>
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
                {edges.map(([a, b], i) => (
                    <line key={i} x1={nodes[a].x} y1={nodes[a].y + 4} x2={nodes[b].x} y2={nodes[b].y + 4} stroke={`${accent}35`} strokeWidth="0.8" />
                ))}
            </svg>
            {nodes.map((n, i) => (
                <div key={n.label} style={{
                    position: "absolute", left: `${n.x}%`, top: `${n.y}%`,
                    transform: "translate(-50%,-50%)",
                    background: i === 1 ? accent : "rgba(255,255,255,0.07)",
                    border: `1px solid ${i === 1 ? accent : "rgba(255,255,255,0.12)"}`,
                    borderRadius: 5, padding: "3px 7px",
                    fontSize: 8, color: i === 1 ? "#fff" : "rgba(255,255,255,0.55)",
                    whiteSpace: "nowrap", fontWeight: 500,
                }}>
                    {n.label}
                </div>
            ))}
        </div>
    );
}

function FunnelMockup({ accent }: { accent: string }) {
    const stages = [
        { label: "Visitors", count: "12,400", pct: 100 },
        { label: "Leads", count: "3,820", pct: 75 },
        { label: "Qualified", count: "1,140", pct: 50 },
        { label: "Closed", count: "284", pct: 28 },
    ];
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {stages.map((s, i) => (
                <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 52, fontSize: 8, color: "rgba(255,255,255,0.4)", textAlign: "right", flexShrink: 0 }}>{s.label}</div>
                    <div style={{ flex: 1, height: 16, background: "rgba(255,255,255,0.05)", borderRadius: 4, overflow: "hidden" }}>
                        <div style={{ width: `${s.pct}%`, height: "100%", borderRadius: 4, background: i === 0 ? accent : `${accent}${["ff", "bb", "77", "44"][i]}` }} />
                    </div>
                    <div style={{ width: 34, fontSize: 8, color: "rgba(255,255,255,0.45)", flexShrink: 0 }}>{s.count}</div>
                </div>
            ))}
        </div>
    );
}

function ScoringMockup({ accent }: { accent: string }) {
    const leads = [
        { name: "Acme Corp", score: 94, tag: "Hot" },
        { name: "Beta Inc", score: 71, tag: "Warm" },
        { name: "Gamma LLC", score: 38, tag: "Cold" },
    ];
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {leads.map((l) => (
                <div key={l.name} style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.04)", borderRadius: 7, padding: "6px 10px" }}>
                    <div style={{ flex: 1, fontSize: 10, color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>{l.name}</div>
                    <div style={{ width: 52, height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2, overflow: "hidden" }}>
                        <div style={{ width: `${l.score}%`, height: "100%", background: l.score > 80 ? accent : l.score > 60 ? "#f59e0b" : "#64748b", borderRadius: 2 }} />
                    </div>
                    <div style={{ fontSize: 9, fontWeight: 700, color: l.score > 80 ? accent : l.score > 60 ? "#f59e0b" : "#64748b", minWidth: 22 }}>{l.score}</div>
                    <div style={{ fontSize: 8, padding: "2px 5px", borderRadius: 4, background: l.score > 80 ? `${accent}20` : "rgba(255,255,255,0.05)", color: l.score > 80 ? accent : "rgba(255,255,255,0.3)" }}>{l.tag}</div>
                </div>
            ))}
        </div>
    );
}

function CRMMockup({ accent }: { accent: string }) {
    const cols = [
        { label: "New", count: 8 },
        { label: "Contacted", count: 5 },
        { label: "Qualified", count: 3 },
        { label: "Closed", count: 12 },
    ];
    return (
        <div style={{ display: "flex", gap: 5 }}>
            {cols.map((c, i) => (
                <div key={c.label} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
                    <div style={{ fontSize: 8, color: "rgba(255,255,255,0.3)", fontWeight: 600, textAlign: "center", letterSpacing: "0.04em" }}>{c.label}</div>
                    <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 6, padding: "5px 4px", display: "flex", flexDirection: "column", gap: 3, minHeight: 55 }}>
                        {Array.from({ length: Math.min(c.count, 3) }).map((_, j) => (
                            <div key={j} style={{ height: 11, borderRadius: 3, background: i === 0 ? `${accent}35` : "rgba(255,255,255,0.07)", borderLeft: i === 0 ? `2px solid ${accent}` : "none" }} />
                        ))}
                        {c.count > 3 && <div style={{ fontSize: 8, color: "rgba(255,255,255,0.2)", textAlign: "center" }}>+{c.count - 3}</div>}
                    </div>
                </div>
            ))}
        </div>
    );
}

function EcommerceMockup({ accent }: { accent: string }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            <div style={{ display: "flex", gap: 5 }}>
                {[["Revenue", "$84k"], ["Orders", "1,204"], ["AOV", "$69"]].map(([l, v], i) => (
                    <div key={l} style={{ flex: 1, background: "rgba(255,255,255,0.05)", borderRadius: 7, padding: "7px 8px" }}>
                        <div style={{ fontSize: 8, color: "rgba(255,255,255,0.3)", marginBottom: 2 }}>{l}</div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: i === 0 ? accent : "#fff" }}>{v}</div>
                    </div>
                ))}
            </div>
            {[["Sneakers Pro X", "$129", "In stock"], ["Wireless Buds", "$89", "Low stock"]].map(([name, price, status]) => (
                <div key={name} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.04)", borderRadius: 7, padding: "6px 8px" }}>
                    <div style={{ width: 22, height: 22, borderRadius: 5, background: `${accent}20`, flexShrink: 0 }} />
                    <div style={{ flex: 1, fontSize: 9, color: "rgba(255,255,255,0.7)" }}>{name}</div>
                    <div style={{ fontSize: 9, fontWeight: 700, color: accent }}>{price}</div>
                    <div style={{ fontSize: 8, color: status === "In stock" ? "#10b981" : "#f59e0b" }}>{status}</div>
                </div>
            ))}
        </div>
    );
}

function ERPMockup({ accent }: { accent: string }) {
    const modules = [
        { label: "Inventory", value: "2,841 SKUs", ok: true },
        { label: "Finance", value: "$1.2M tracked", ok: true },
        { label: "HR", value: "48 employees", ok: true },
        { label: "Fulfilment", value: "3 pending", ok: false },
    ];
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {modules.map((m) => (
                <div key={m.label} style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.04)", borderRadius: 7, padding: "6px 10px" }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: m.ok ? "#10b981" : "#f59e0b", flexShrink: 0 }} />
                    <div style={{ flex: 1, fontSize: 9, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{m.label}</div>
                    <div style={{ fontSize: 9, color: m.ok ? "rgba(255,255,255,0.45)" : "#f59e0b" }}>{m.value}</div>
                </div>
            ))}
        </div>
    );
}

function PreviewVisual({ type, accent }: { type: PreviewVisualType; accent: string }) {
    switch (type) {
        case "ai-workflow": return <WorkflowMockup accent={accent} />;
        case "ai-agent": return <WorkflowMockup accent={accent} />;
        case "chat": return <ChatMockup accent={accent} />;
        case "voice": return <VoiceMockup accent={accent} />;
        case "code": return <CodeMockup accent={accent} />;
        case "dashboard": return <DashboardMockup accent={accent} />;
        case "ecommerce": return <EcommerceMockup accent={accent} />;
        case "erp": return <ERPMockup accent={accent} />;
        case "cloud": return <CloudMockup accent={accent} />;
        case "funnel": return <FunnelMockup accent={accent} />;
        case "scoring": return <ScoringMockup accent={accent} />;
        case "crm": return <CRMMockup accent={accent} />;
        default: return <DashboardMockup accent={accent} />;
    }
}

/* ─────────────────────────────────────────────────────────────
   Main component
───────────────────────────────────────────────────────────── */
export default function Layer3Preview({ activePreviewId }: Layer3PreviewProps) {
    const content: PreviewContent =
        previewContents.find((p) => p.id === activePreviewId) ?? previewContents[0];

    return (
        <div
            style={{
                width: "100%",
                height: "100%",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* Radial glow */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(ellipse 70% 60% at 80% 0%, ${content.accentColor}22, transparent)`,
                    transition: "background 0.4s ease",
                    pointerEvents: "none",
                }}
            />

            <AnimatePresence mode="wait">
                <motion.div
                    key={content.id}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    style={{
                        display: "flex",
                        width: "100%",
                        height: "100%",
                        padding: "28px 28px 28px 28px",
                        gap: 24,
                        position: "relative",
                    }}
                >
                    {/* ── Left: text content — 48% ── */}
                    <div style={{ flex: "0 0 48%", display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>
                        {/* Badge */}
                        <div
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 6,
                                padding: "5px 10px",
                                borderRadius: 6,
                                background: `${content.accentColor}20`,
                                border: `1px solid ${content.accentColor}35`,
                                width: "fit-content",
                            }}
                        >
                            <div style={{ width: 5, height: 5, borderRadius: "50%", background: content.accentColor }} />
                            <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em", color: content.accentColor }}>
                                {content.badge}
                            </span>
                        </div>

                        {/* Title */}
                        <h3
                            style={{
                                fontSize: 20,
                                fontWeight: 700,
                                color: "#ffffff",
                                margin: 0,
                                lineHeight: 1.2,
                                letterSpacing: "-0.3px",
                            }}
                        >
                            {content.title}
                        </h3>

                        {/* Description */}
                        <p
                            style={{
                                fontSize: 13,
                                lineHeight: 1.7,
                                color: "rgba(255,255,255,0.55)",
                                margin: 0,
                            }}
                        >
                            {content.description}
                        </p>

                        {/* Bullets */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                            {content.bullets.map((b) => (
                                <div key={b} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                    <CheckCircle2
                                        size={13}
                                        strokeWidth={2.5}
                                        style={{ color: content.accentColor, flexShrink: 0 }}
                                    />
                                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>
                                        {b}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <motion.a
                            href={content.ctaHref}
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 7,
                                marginTop: "auto",
                                paddingTop: 8,
                                fontSize: 13,
                                fontWeight: 600,
                                color: content.accentColor,
                                textDecoration: "none",
                            }}
                            whileHover={{ x: 3 }}
                            transition={{ duration: 0.18 }}
                        >
                            {content.ctaLabel}
                            <motion.span
                                style={{ display: "flex" }}
                                whileHover={{ x: 4 }}
                                transition={{ duration: 0.18 }}
                            >
                                <ArrowRight size={14} strokeWidth={2.5} />
                            </motion.span>
                        </motion.a>
                    </div>

                    {/* ── Right: mockup + metric cards ── */}
                    <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                        {/* Mockup window */}
                        <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            style={{
                                background: "rgba(255,255,255,0.04)",
                                border: "1px solid rgba(255,255,255,0.08)",
                                borderRadius: 14,
                                padding: 14,
                                flex: 1,
                                overflow: "hidden",
                            }}
                        >
                            {/* Mini browser chrome */}
                            <div style={{ display: "flex", gap: 4, marginBottom: 10 }}>
                                {["#ff5f57", "#febc2e", "#28c840"].map(c => (
                                    <div key={c} style={{ width: 7, height: 7, borderRadius: "50%", background: c }} />
                                ))}
                            </div>
                            <PreviewVisual type={content.visualType} accent={content.accentColor} />
                        </motion.div>

                        {/* Metric cards */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                            {content.metrics.map((m, i) => (
                                <motion.div
                                    key={m.label}
                                    initial={{ opacity: 0, x: 12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.06, duration: 0.25, ease: EASE }}
                                    whileHover={{ y: -3, boxShadow: "0 8px 24px rgba(0,0,0,0.25)" }}
                                    style={{
                                        background: "rgba(255,255,255,0.06)",
                                        border: "1px solid rgba(255,255,255,0.08)",
                                        borderRadius: 10,
                                        padding: "8px 12px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        cursor: "default",
                                    }}
                                >
                                    <span style={{ fontSize: 10, color: "rgba(255,255,255,0.45)" }}>{m.label}</span>
                                    <div style={{ textAlign: "right" }}>
                                        <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", lineHeight: 1 }}>{m.value}</div>
                                        <div style={{ fontSize: 9, color: content.accentColor, marginTop: 2 }}>{m.delta}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
