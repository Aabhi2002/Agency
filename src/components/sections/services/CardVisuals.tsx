/**
 * services/CardVisuals.tsx
 * ------------------------
 * Believable product UI fragments — not AI-generated diagrams.
 * Each visual looks like a cropped screenshot from a real SaaS product.
 * Asymmetric, partially cropped, realistic content.
 */

import type { VisualType } from "./serviceData";

const BG = "#071936";
const BORDER = "rgba(255,255,255,0.07)";

/* ─── AI Workflow Visual ─────────────────────────────────── */
/* Automation canvas: trigger → agent → actions, like n8n/Make */
function AIWorkflowVisual() {
    const blocks = [
        { label: "Webhook Trigger", sub: "POST /leads", color: "#6366f1", x: 0 },
        { label: "AI Qualifier", sub: "GPT-4 · scoring", color: "#8b5cf6", x: 1 },
        { label: "Route Lead", sub: "if score > 70", color: "#0ea5e9", x: 2 },
    ];
    const actions = [
        { label: "Add to CRM", color: "#10b981" },
        { label: "Send Slack alert", color: "#f59e0b" },
        { label: "Email sequence", color: "#6366f1" },
    ];

    return (
        <div style={{ width: "100%", height: "100%", background: BG, borderRadius: 12, overflow: "hidden", padding: "12px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
            {/* Canvas header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
                <span style={{ fontSize: 9, fontWeight: 600, color: "rgba(255,255,255,0.4)", letterSpacing: "0.08em" }}>WORKFLOW CANVAS</span>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#10b981" }} />
                    <span style={{ fontSize: 8, color: "#10b981", fontWeight: 600 }}>Active</span>
                </div>
            </div>

            {/* Main pipeline row */}
            <div style={{ display: "flex", alignItems: "center", gap: 0, flexShrink: 0 }}>
                {blocks.map((b, i) => (
                    <div key={b.label} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                        <div style={{
                            flex: 1,
                            background: `${b.color}14`,
                            border: `1px solid ${b.color}40`,
                            borderRadius: 8,
                            padding: "7px 9px",
                        }}>
                            <div style={{ fontSize: 9, fontWeight: 600, color: "#fff", marginBottom: 2 }}>{b.label}</div>
                            <div style={{ fontSize: 7.5, color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}>{b.sub}</div>
                        </div>
                        {i < blocks.length - 1 && (
                            <div style={{ width: 16, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                                    <path d="M0 3h8M6 1l2 2-2 2" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Branch line */}
            <div style={{ display: "flex", justifyContent: "flex-end", paddingRight: "16.5%", flexShrink: 0 }}>
                <div style={{ width: 1, height: 10, background: "rgba(255,255,255,0.1)" }} />
            </div>

            {/* Action branches */}
            <div style={{ display: "flex", flexDirection: "column", gap: 5, flex: 1 }}>
                {actions.map((a) => (
                    <div key={a.label} style={{
                        display: "flex", alignItems: "center", gap: 7,
                        background: "rgba(255,255,255,0.03)",
                        border: `1px solid ${BORDER}`,
                        borderRadius: 7, padding: "5px 9px",
                    }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: a.color, flexShrink: 0 }} />
                        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.65)", fontWeight: 500 }}>{a.label}</span>
                        <span style={{ marginLeft: "auto", fontSize: 7.5, color: "rgba(255,255,255,0.25)", fontFamily: "monospace" }}>→ run</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─── Product Dashboard Visual ───────────────────────────── */
/* App viewport: sidebar + main content, cropped at right edge */
function ProductDashVisual() {
    const navItems = ["Dashboard", "Users", "Billing", "Settings"];
    const rows = [
        { name: "Acme Corp", plan: "Pro", status: "Active", joined: "Jan 12" },
        { name: "Bright Labs", plan: "Starter", status: "Active", joined: "Jan 14" },
        { name: "Nova Systems", plan: "Pro", status: "Trialing", joined: "Jan 15" },
        { name: "Orbit Inc", plan: "Enterprise", status: "Active", joined: "Jan 16" },
    ];

    return (
        <div style={{ width: "100%", height: "100%", background: BG, borderRadius: 12, overflow: "hidden", display: "flex" }}>
            {/* Sidebar */}
            <div style={{ width: 44, background: "rgba(0,0,0,0.3)", borderRight: `1px solid ${BORDER}`, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 12, gap: 10, flexShrink: 0 }}>
                <div style={{ width: 22, height: 22, borderRadius: 6, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", marginBottom: 6 }} />
                {navItems.map((n, i) => (
                    <div key={n} style={{ width: 28, height: 28, borderRadius: 7, background: i === 0 ? "rgba(99,102,241,0.2)" : "rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <div style={{ width: 10, height: 2, borderRadius: 1, background: i === 0 ? "#6366f1" : "rgba(255,255,255,0.2)" }} />
                    </div>
                ))}
            </div>

            {/* Main */}
            <div style={{ flex: 1, minWidth: 0, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
                {/* Page header */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
                    <span style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.8)" }}>Users</span>
                    <div style={{ fontSize: 8, padding: "3px 8px", borderRadius: 5, background: "rgba(99,102,241,0.2)", color: "#818cf8", fontWeight: 600 }}>+ Invite</div>
                </div>

                {/* Table header */}
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 4, flexShrink: 0 }}>
                    {["Name", "Plan", "Status", "Joined"].map(h => (
                        <span key={h} style={{ fontSize: 7.5, color: "rgba(255,255,255,0.3)", fontWeight: 600, letterSpacing: "0.05em" }}>{h}</span>
                    ))}
                </div>

                {/* Table rows */}
                <div style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
                    {rows.map((r, i) => (
                        <div key={r.name} style={{
                            display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 4,
                            padding: "5px 6px", borderRadius: 6,
                            background: i === 0 ? "rgba(99,102,241,0.07)" : "rgba(255,255,255,0.02)",
                            border: `1px solid ${i === 0 ? "rgba(99,102,241,0.15)" : "transparent"}`,
                            alignItems: "center",
                        }}>
                            <span style={{ fontSize: 9, color: "rgba(255,255,255,0.75)", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.name}</span>
                            <span style={{ fontSize: 8, color: "rgba(255,255,255,0.4)" }}>{r.plan}</span>
                            <span style={{ fontSize: 7.5, padding: "1px 5px", borderRadius: 4, background: r.status === "Active" ? "rgba(16,185,129,0.15)" : "rgba(245,158,11,0.15)", color: r.status === "Active" ? "#10b981" : "#f59e0b", fontWeight: 600, width: "fit-content" }}>{r.status}</span>
                            <span style={{ fontSize: 8, color: "rgba(255,255,255,0.3)" }}>{r.joined}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

/* ─── CRM Pipeline Visual ────────────────────────────────── */
/* Lead inbox: list of leads with status, like a real CRM */
function CRMPipelineVisual() {
    const leads = [
        { name: "James Whitfield", company: "Acme Corp", stage: "Qualified", time: "2m ago", hot: true },
        { name: "Priya Mehta", company: "Nova Labs", stage: "Contacted", time: "14m ago", hot: false },
        { name: "Tom Eriksson", company: "Bright Co", stage: "New", time: "1h ago", hot: false },
        { name: "Sara Okonkwo", company: "Orbit Inc", stage: "Qualified", time: "3h ago", hot: true },
        { name: "David Chen", company: "Flux Systems", stage: "Proposal", time: "5h ago", hot: false },
    ];
    const stageColor: Record<string, string> = {
        New: "#64748b", Contacted: "#0ea5e9", Qualified: "#10b981", Proposal: "#f59e0b",
    };

    return (
        <div style={{ width: "100%", height: "100%", background: BG, borderRadius: 12, overflow: "hidden", display: "flex", flexDirection: "column", padding: "10px 12px", gap: 8 }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
                <span style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.5)", letterSpacing: "0.07em" }}>LEAD INBOX</span>
                <span style={{ fontSize: 8, color: "rgba(255,255,255,0.25)" }}>5 leads</span>
            </div>

            {/* Lead rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
                {leads.map((l) => (
                    <div key={l.name} style={{
                        display: "flex", alignItems: "center", gap: 8,
                        padding: "6px 8px", borderRadius: 8,
                        background: l.hot ? "rgba(99,102,241,0.07)" : "rgba(255,255,255,0.02)",
                        border: `1px solid ${l.hot ? "rgba(99,102,241,0.18)" : BORDER}`,
                    }}>
                        {/* Avatar */}
                        <div style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(99,102,241,0.2)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <span style={{ fontSize: 9, fontWeight: 700, color: "#818cf8" }}>{l.name[0]}</span>
                        </div>
                        {/* Info */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 9, fontWeight: 600, color: "rgba(255,255,255,0.8)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{l.name}</div>
                            <div style={{ fontSize: 7.5, color: "rgba(255,255,255,0.3)" }}>{l.company}</div>
                        </div>
                        {/* Stage pill */}
                        <span style={{ fontSize: 7.5, padding: "2px 6px", borderRadius: 4, background: `${stageColor[l.stage]}18`, color: stageColor[l.stage], fontWeight: 600, flexShrink: 0 }}>{l.stage}</span>
                        {/* Time */}
                        <span style={{ fontSize: 7.5, color: "rgba(255,255,255,0.2)", flexShrink: 0 }}>{l.time}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─── Cloud Architecture Visual ─────────────────────────── */
/* Terminal deploy log + service health list */
function CloudArchVisual() {
    const logLines = [
        { text: "$ docker build -t app:v2.4.1 .", color: "rgba(255,255,255,0.5)" },
        { text: "✓ Layer cache hit (12/14)", color: "#10b981" },
        { text: "✓ Image pushed to ECR", color: "#10b981" },
        { text: "$ kubectl rollout deploy/app-prod", color: "rgba(255,255,255,0.5)" },
        { text: "✓ 3/3 pods running", color: "#10b981" },
        { text: "✓ Health check passed", color: "#10b981" },
        { text: "▸ Deployment complete · v2.4.1", color: "#6366f1" },
    ];
    const services = [
        { name: "api-prod", status: "Healthy", pods: "3/3" },
        { name: "worker", status: "Healthy", pods: "2/2" },
        { name: "postgres-rds", status: "Healthy", pods: "—" },
        { name: "redis", status: "Healthy", pods: "1/1" },
    ];

    return (
        <div style={{ width: "100%", height: "100%", background: BG, borderRadius: 12, overflow: "hidden", display: "flex", gap: 8, padding: "10px 12px" }}>
            {/* Terminal */}
            <div style={{ flex: 1, minWidth: 0, background: "#020817", borderRadius: 8, padding: "8px 10px", display: "flex", flexDirection: "column", gap: 3, overflow: "hidden", border: `1px solid ${BORDER}` }}>
                <div style={{ display: "flex", gap: 4, marginBottom: 4, flexShrink: 0 }}>
                    {["#ff5f57", "#febc2e", "#28c840"].map(c => <div key={c} style={{ width: 6, height: 6, borderRadius: "50%", background: c }} />)}
                </div>
                {logLines.map((l, i) => (
                    <div key={i} style={{ fontSize: 8, color: l.color, fontFamily: "monospace", lineHeight: 1.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{l.text}</div>
                ))}
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                    <span style={{ fontSize: 8, color: "#10b981", fontFamily: "monospace" }}>$</span>
                    <div style={{ width: 6, height: 10, background: "rgba(255,255,255,0.5)", borderRadius: 1 }} />
                </div>
            </div>

            {/* Service list */}
            <div style={{ width: 100, flexShrink: 0, display: "flex", flexDirection: "column", gap: 5 }}>
                <span style={{ fontSize: 7.5, fontWeight: 700, color: "rgba(255,255,255,0.3)", letterSpacing: "0.07em" }}>SERVICES</span>
                {services.map((s) => (
                    <div key={s.name} style={{ background: "rgba(255,255,255,0.03)", borderRadius: 6, padding: "5px 7px", border: `1px solid ${BORDER}` }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 2 }}>
                            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#10b981", flexShrink: 0 }} />
                            <span style={{ fontSize: 8, color: "rgba(255,255,255,0.65)", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.name}</span>
                        </div>
                        <div style={{ fontSize: 7, color: "rgba(255,255,255,0.25)" }}>pods {s.pods}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─── Commerce Analytics Visual ─────────────────────────── */
/* Order table + activity feed */
function CommerceAnalyticsVisual() {
    const orders = [
        { id: "#4821", customer: "Emma T.", amount: "$129", status: "Shipped" },
        { id: "#4820", customer: "Liam K.", amount: "$89", status: "Processing" },
        { id: "#4819", customer: "Aisha M.", amount: "$214", status: "Delivered" },
        { id: "#4818", customer: "Noah P.", amount: "$67", status: "Shipped" },
    ];
    const statusColor: Record<string, string> = {
        Shipped: "#0ea5e9", Processing: "#f59e0b", Delivered: "#10b981",
    };
    const feed = [
        { text: "New order from Emma T.", time: "just now" },
        { text: "Cart recovered · $89", time: "4m ago" },
        { text: "AI upsell accepted · +$40", time: "12m ago" },
    ];

    return (
        <div style={{ width: "100%", height: "100%", background: BG, borderRadius: 12, overflow: "hidden", display: "flex", flexDirection: "column", padding: "10px 12px", gap: 8 }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
                <span style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.5)", letterSpacing: "0.07em" }}>ORDERS</span>
                <span style={{ fontSize: 8, color: "rgba(255,255,255,0.25)" }}>Today</span>
            </div>

            {/* Order rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: 3, flexShrink: 0 }}>
                {orders.map((o) => (
                    <div key={o.id} style={{ display: "grid", gridTemplateColumns: "1fr 2fr 1fr 1.2fr", gap: 4, padding: "5px 6px", borderRadius: 6, background: "rgba(255,255,255,0.02)", border: `1px solid ${BORDER}`, alignItems: "center" }}>
                        <span style={{ fontSize: 8, color: "rgba(255,255,255,0.3)", fontFamily: "monospace" }}>{o.id}</span>
                        <span style={{ fontSize: 8.5, color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>{o.customer}</span>
                        <span style={{ fontSize: 8.5, fontWeight: 700, color: "#fff" }}>{o.amount}</span>
                        <span style={{ fontSize: 7.5, padding: "1px 5px", borderRadius: 4, background: `${statusColor[o.status]}18`, color: statusColor[o.status], fontWeight: 600, width: "fit-content" }}>{o.status}</span>
                    </div>
                ))}
            </div>

            {/* Activity feed */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontSize: 7.5, fontWeight: 700, color: "rgba(255,255,255,0.25)", letterSpacing: "0.07em" }}>ACTIVITY</span>
                {feed.map((f) => (
                    <div key={f.text} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                        <div style={{ width: 5, height: 5, borderRadius: "50%", background: "rgba(99,102,241,0.5)", flexShrink: 0 }} />
                        <span style={{ flex: 1, fontSize: 8.5, color: "rgba(255,255,255,0.55)" }}>{f.text}</span>
                        <span style={{ fontSize: 7.5, color: "rgba(255,255,255,0.2)", flexShrink: 0 }}>{f.time}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─── Export map ─────────────────────────────────────────── */
export const visualMap: Record<VisualType, React.FC> = {
    "ai-workflow": AIWorkflowVisual,
    "product-dash": ProductDashVisual,
    "crm-pipeline": CRMPipelineVisual,
    "cloud-arch": CloudArchVisual,
    "commerce-analytics": CommerceAnalyticsVisual,
};
