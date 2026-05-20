/**
 * work/CaseStudyVisuals.tsx
 * -------------------------
 * JSX-drawn visuals for each case study card.
 * No stock images. Each is purpose-built for its project.
 */

import type { CaseStudy } from "./caseStudyData";

/* ─── Voice Workflow Visual ──────────────────────────────── */
/* Voice transcript panel — looks like a real call recording UI */
export function VoiceWorkflowVisual() {
    const transcript = [
        { speaker: "Agent", text: "Hi, thanks for reaching out. Can I ask what brought you in today?", time: "0:04" },
        { speaker: "Prospect", text: "We're looking for an AI solution to handle our inbound leads.", time: "0:11" },
        { speaker: "Agent", text: "Got it. What's your current monthly volume of inbound leads?", time: "0:18" },
        { speaker: "Prospect", text: "Around 400 to 500 per month, mostly from paid ads.", time: "0:26" },
        { speaker: "Agent", text: "And what's your current qualification process — manual or automated?", time: "0:34" },
    ];

    return (
        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
            {/* Call header */}
            <div style={{
                background: "#0f172a", borderRadius: 12, padding: "12px 16px",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                border: "1px solid rgba(255,255,255,0.06)", flexShrink: 0,
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(99,102,241,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ fontSize: 12 }}>📞</span>
                    </div>
                    <div>
                        <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.8)" }}>Inbound call · +1 (555) 0182</div>
                        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", marginTop: 1 }}>Voice AI · Qualifying</div>
                    </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 6px #10b981" }} />
                    <span style={{ fontSize: 9, color: "#10b981", fontWeight: 600, fontFamily: "monospace" }}>0:42</span>
                </div>
            </div>

            {/* Transcript */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8, overflow: "hidden" }}>
                {transcript.map((t, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                        <span style={{ fontSize: 8, fontWeight: 700, color: t.speaker === "Agent" ? "#6366f1" : "#94a3b8", minWidth: 48, flexShrink: 0, paddingTop: 2 }}>{t.speaker}</span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{ fontSize: 10, color: "rgba(255,255,255,0.65)", lineHeight: 1.5, margin: 0 }}>{t.text}</p>
                        </div>
                        <span style={{ fontSize: 8, color: "rgba(255,255,255,0.2)", flexShrink: 0, fontFamily: "monospace", paddingTop: 2 }}>{t.time}</span>
                    </div>
                ))}
            </div>

            {/* Score strip */}
            <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                {[
                    { label: "Lead Score", value: "87/100", color: "#10b981" },
                    { label: "Intent", value: "High", color: "#6366f1" },
                    { label: "Stage", value: "Qualify", color: "#0ea5e9" },
                    { label: "Next", value: "Route →", color: "#f59e0b" },
                ].map((m) => (
                    <div key={m.label} style={{
                        flex: 1, background: "#f8fafc", borderRadius: 8, padding: "7px 8px",
                        border: "1px solid rgba(0,0,0,0.06)", borderTop: `2px solid ${m.color}`,
                    }}>
                        <div style={{ fontSize: 7.5, color: "#94a3b8", marginBottom: 2 }}>{m.label}</div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: "#0f172a" }}>{m.value}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─── Appointment Workflow Visual ────────────────────────── */
export function AppointmentWorkflowVisual() {
    const slots = [
        { time: "9:00 AM", status: "booked", name: "Sarah K." },
        { time: "10:30 AM", status: "booked", name: "James R." },
        { time: "11:00 AM", status: "available", name: "" },
        { time: "2:00 PM", status: "booked", name: "Priya M." },
        { time: "3:30 PM", status: "available", name: "" },
    ];

    return (
        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
            {/* Calendar header */}
            <div style={{
                background: "#0f172a", borderRadius: 12, padding: "10px 14px",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                border: "1px solid rgba(255,255,255,0.06)",
            }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.8)" }}>Today · Mon 14</span>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 5px #10b981" }} />
                    <span style={{ fontSize: 9, color: "#10b981", fontWeight: 600 }}>AI Booking Active</span>
                </div>
            </div>

            {/* Time slots */}
            <div style={{ display: "flex", flexDirection: "column", gap: 5, flex: 1 }}>
                {slots.map((slot) => (
                    <div key={slot.time} style={{
                        display: "flex", alignItems: "center", gap: 8,
                        padding: "7px 10px", borderRadius: 8,
                        background: slot.status === "booked" ? "rgba(14,165,233,0.08)" : "rgba(0,0,0,0.02)",
                        border: `1px solid ${slot.status === "booked" ? "rgba(14,165,233,0.2)" : "rgba(0,0,0,0.06)"}`,
                    }}>
                        <span style={{ fontSize: 9, fontWeight: 600, color: "#64748b", minWidth: 52 }}>{slot.time}</span>
                        <div style={{
                            width: 6, height: 6, borderRadius: "50%", flexShrink: 0,
                            background: slot.status === "booked" ? "#0ea5e9" : "#e2e8f0",
                        }} />
                        <span style={{ fontSize: 10, color: slot.status === "booked" ? "#0f172a" : "#94a3b8", fontWeight: slot.status === "booked" ? 500 : 400 }}>
                            {slot.status === "booked" ? slot.name : "Available"}
                        </span>
                        {slot.status === "booked" && (
                            <span style={{ marginLeft: "auto", fontSize: 8, padding: "2px 6px", borderRadius: 4, background: "rgba(14,165,233,0.12)", color: "#0ea5e9", fontWeight: 600 }}>
                                Confirmed
                            </span>
                        )}
                    </div>
                ))}
            </div>

            {/* AI chat bubble */}
            <div style={{
                background: "rgba(14,165,233,0.08)", borderRadius: 10, padding: "8px 12px",
                border: "1px solid rgba(14,165,233,0.15)",
            }}>
                <span style={{ fontSize: 10, color: "#0369a1", fontStyle: "italic" }}>
                    &ldquo;I&apos;ve booked you for Tuesday at 10:30 AM. A confirmation has been sent.&rdquo;
                </span>
            </div>
        </div>
    );
}

/* ─── RAG Platform Visual ────────────────────────────────── */
export function RAGPlatformVisual() {
    const docs = [
        { name: "Q3 Strategy.pdf", match: 98, snippet: "...revenue targets for Q3 include..." },
        { name: "Product Roadmap.md", match: 91, snippet: "...feature prioritisation based on..." },
        { name: "API Docs v2.pdf", match: 84, snippet: "...authentication flow requires..." },
    ];

    return (
        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
            {/* Search bar */}
            <div style={{
                background: "#0f172a", borderRadius: 10, padding: "8px 12px",
                display: "flex", alignItems: "center", gap: 8,
                border: "1px solid rgba(255,255,255,0.08)",
            }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontStyle: "italic" }}>
                    What are our Q3 revenue targets?
                </span>
                <div style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: "#8b5cf6", boxShadow: "0 0 5px #8b5cf6" }} />
            </div>

            {/* AI answer */}
            <div style={{
                background: "rgba(139,92,246,0.08)", borderRadius: 10, padding: "10px 12px",
                border: "1px solid rgba(139,92,246,0.2)",
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 5 }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#8b5cf6" }} />
                    <span style={{ fontSize: 9, fontWeight: 700, color: "#8b5cf6", letterSpacing: "0.06em" }}>AI ANSWER</span>
                </div>
                <p style={{ fontSize: 10, color: "#1e293b", lineHeight: 1.6, margin: 0 }}>
                    Based on 3 documents: Q3 targets are <strong>$2.4M ARR</strong> with a focus on enterprise expansion and 40% growth in SMB segment.
                </p>
            </div>

            {/* Source documents */}
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                <span style={{ fontSize: 9, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.06em", textTransform: "uppercase" }}>Sources</span>
                {docs.map((doc) => (
                    <div key={doc.name} style={{
                        display: "flex", alignItems: "center", gap: 8,
                        padding: "6px 10px", borderRadius: 7,
                        background: "rgba(0,0,0,0.02)",
                        border: "1px solid rgba(0,0,0,0.06)",
                    }}>
                        <div style={{ width: 22, height: 22, borderRadius: 5, background: "rgba(139,92,246,0.1)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
                            </svg>
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 9, fontWeight: 600, color: "#0f172a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{doc.name}</div>
                            <div style={{ fontSize: 8, color: "#94a3b8", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{doc.snippet}</div>
                        </div>
                        <div style={{
                            fontSize: 8, fontWeight: 700, padding: "2px 6px", borderRadius: 4,
                            background: "rgba(139,92,246,0.1)", color: "#8b5cf6",
                        }}>
                            {doc.match}%
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─── Visual map ─────────────────────────────────────────── */
export const visualMap: Record<CaseStudy["visualType"], React.FC> = {
    "voice-workflow": VoiceWorkflowVisual,
    "appointment-workflow": AppointmentWorkflowVisual,
    "rag-platform": RAGPlatformVisual,
};
