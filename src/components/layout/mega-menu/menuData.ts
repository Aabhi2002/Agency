/**
 * mega-menu/menuData.ts
 * ---------------------
 * 3-layer progressive mega menu data.
 * Layer 1 → categories. Layer 2 → sub-services. Layer 3 → preview.
 */

/* ── Layer 2 sub-item ─────────────────────────────────────── */
export interface SubItem {
    id: string;
    label: string;
    description: string;
    href: string;
    /** Which Layer 3 preview to show */
    previewId: string;
}

/* ── Layer 1 category ─────────────────────────────────────── */
export interface Category {
    id: string;
    label: string;
    /** SVG path data for the icon */
    iconPath: string;
    /** Default preview when category is first activated */
    defaultPreviewId: string;
    items: SubItem[];
}

/* ── Layer 3 preview ──────────────────────────────────────── */
export interface PreviewContent {
    id: string;
    badge: string;
    title: string;
    description: string;
    bullets: string[];
    ctaLabel: string;
    ctaHref: string;
    accentColor: string;
    visualType: PreviewVisualType;
    metrics: { label: string; value: string; delta: string }[];
}

export type PreviewVisualType =
    | "ai-workflow"
    | "ai-agent"
    | "chat"
    | "voice"
    | "code"
    | "dashboard"
    | "ecommerce"
    | "erp"
    | "cloud"
    | "funnel"
    | "scoring"
    | "crm";

/* ═══════════════════════════════════════════════════════════
   LAYER 1 — CATEGORIES
═══════════════════════════════════════════════════════════ */
export const categories: Category[] = [
    {
        id: "ai",
        label: "AI Solutions",
        iconPath: "M13 10V3L4 14h7v7l9-11h-7z", // zap
        defaultPreviewId: "ai-automation",
        items: [
            { id: "ai-automation", label: "AI Automation Solutions", description: "End-to-end workflow automation with AI", href: "/services/ai-automation", previewId: "ai-automation" },
            { id: "ai-agent", label: "AI Agent Development", description: "Autonomous agents for ops and sales", href: "/services/ai-agents", previewId: "ai-agent" },
            { id: "gen-ai", label: "Generative AI Solutions", description: "LLM-powered features in your product", href: "/services/generative-ai", previewId: "gen-ai" },
            { id: "ai-chatbot", label: "AI Chatbot Solutions", description: "Assistants trained on your data", href: "/services/ai-chatbots", previewId: "ai-chatbot" },
            { id: "voice-ai", label: "Voice AI Solutions", description: "Natural language voice interfaces", href: "/services/voice-ai", previewId: "voice-ai" },
        ],
    },
    {
        id: "product",
        label: "Product Development",
        iconPath: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4", // code
        defaultPreviewId: "mvp",
        items: [
            { id: "mvp", label: "MVP Development", description: "Ship your first version in weeks", href: "/services/mvp", previewId: "mvp" },
            { id: "saas", label: "SaaS Product Development", description: "Scalable multi-tenant platforms", href: "/services/saas", previewId: "saas" },
            { id: "web-app", label: "Web & Business Applications", description: "Full-stack product engineering", href: "/services/web-apps", previewId: "web-app" },
        ],
    },
    {
        id: "commerce",
        label: "Commerce Solutions",
        iconPath: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z", // cart
        defaultPreviewId: "ecommerce",
        items: [
            { id: "ecommerce", label: "E-Commerce Development", description: "High-converting storefronts at scale", href: "/services/ecommerce", previewId: "ecommerce" },
            { id: "commerce-agents", label: "AI Powered Commerce Agents", description: "Intelligent agents for sales & support", href: "/services/commerce-agents", previewId: "commerce-agents" },
            { id: "erp", label: "ERP & Business Operations", description: "Unified operations and resource planning", href: "/services/erp", previewId: "erp" },
        ],
    },
    {
        id: "infra",
        label: "Integrations & Infrastructure",
        iconPath: "M5 12h14M12 5l7 7-7 7", // arrow-right (represents connectivity)
        defaultPreviewId: "api",
        items: [
            { id: "api", label: "API Integrations", description: "Connect any tool, platform or data source", href: "/services/api-integrations", previewId: "api" },
            { id: "cloud", label: "Cloud Infrastructure", description: "AWS, Docker and Kubernetes at scale", href: "/services/cloud", previewId: "cloud" },
        ],
    },
    {
        id: "growth",
        label: "Growth Systems",
        iconPath: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6", // trending-up
        defaultPreviewId: "lead-capture",
        items: [
            { id: "lead-capture", label: "Lead Capture Systems", description: "Forms, funnels and inbound pipelines", href: "/services/lead-capture", previewId: "lead-capture" },
            { id: "lead-qualify", label: "Lead Qualification", description: "AI-scored qualification at top of funnel", href: "/services/lead-qualification", previewId: "lead-qualify" },
            { id: "lead-score", label: "Lead Scoring", description: "Predictive models that rank intent", href: "/services/lead-scoring", previewId: "lead-score" },
            { id: "lead-route", label: "Lead Routing", description: "Smart assignment to the right rep", href: "/services/lead-routing", previewId: "lead-route" },
            { id: "sales-auto", label: "Sales Automation", description: "Sequences, follow-ups and pipeline ops", href: "/services/sales-automation", previewId: "sales-auto" },
            { id: "crm", label: "CRM Workflows", description: "Automated CRM hygiene and enrichment", href: "/services/crm-workflows", previewId: "crm" },
        ],
    },
];

/* ═══════════════════════════════════════════════════════════
   LAYER 3 — PREVIEW CONTENTS
═══════════════════════════════════════════════════════════ */
export const previewContents: PreviewContent[] = [
    {
        id: "ai-automation",
        badge: "AI AUTOMATION",
        title: "AI Automation Solutions",
        description: "Automate repetitive tasks and business processes with AI workflows and intelligent automation systems.",
        bullets: ["AI Workflow Automation", "CRM Automation", "Business Process Automation", "Email & Task Automation", "Lead Management Systems"],
        ctaLabel: "Explore AI Automation",
        ctaHref: "/services/ai-automation",
        accentColor: "#6366f1",
        visualType: "ai-workflow",
        metrics: [
            { label: "Automation Executed", value: "1,247", delta: "+18.5% this week" },
            { label: "Time Saved", value: "128 hrs", delta: "+32% this week" },
            { label: "Tasks Automated", value: "3,892", delta: "+24% this week" },
        ],
    },
    {
        id: "ai-agent",
        badge: "AI AGENTS",
        title: "AI Agent Development",
        description: "Build intelligent agents for support, sales and business workflows that act autonomously on your behalf.",
        bullets: ["Customer Support Agents", "Sales Agents", "Voice AI Agents", "Multi-Agent Systems", "Agent Orchestration"],
        ctaLabel: "Build an Agent",
        ctaHref: "/services/ai-agents",
        accentColor: "#8b5cf6",
        visualType: "ai-agent",
        metrics: [
            { label: "Agents Deployed", value: "47", delta: "+12 this month" },
            { label: "Conversations", value: "28,491", delta: "+127% this week" },
            { label: "Resolution Rate", value: "94.2%", delta: "+8% vs baseline" },
        ],
    },
    {
        id: "gen-ai",
        badge: "GENERATIVE AI",
        title: "Generative AI Solutions",
        description: "Embed LLM-powered features directly into your product — content generation, summarisation and semantic search.",
        bullets: ["Content Generation", "Semantic Search", "Document Summarisation", "AI Copilots", "RAG Systems"],
        ctaLabel: "Explore GenAI",
        ctaHref: "/services/generative-ai",
        accentColor: "#a78bfa",
        visualType: "chat",
        metrics: [
            { label: "Tokens Processed", value: "2.4M", delta: "+340% this month" },
            { label: "Accuracy Score", value: "97.1%", delta: "+4.2% vs GPT-4" },
            { label: "Latency", value: "180ms", delta: "−62ms optimised" },
        ],
    },
    {
        id: "ai-chatbot",
        badge: "AI CHATBOTS",
        title: "AI Chatbot Solutions",
        description: "Custom conversational assistants trained on your data for support, lead generation and internal knowledge bases.",
        bullets: ["Support Chatbots", "Lead Gen Bots", "Knowledge Base Bots", "Multilingual Support", "CRM Integration"],
        ctaLabel: "Build a Chatbot",
        ctaHref: "/services/ai-chatbots",
        accentColor: "#6366f1",
        visualType: "chat",
        metrics: [
            { label: "Chats Handled", value: "12,847", delta: "+89% this month" },
            { label: "CSAT Score", value: "4.8/5", delta: "+0.6 vs human" },
            { label: "Cost per Chat", value: "$0.04", delta: "−94% vs agent" },
        ],
    },
    {
        id: "voice-ai",
        badge: "VOICE AI",
        title: "Voice AI Solutions",
        description: "Natural language voice interfaces for customer service, scheduling and hands-free business operations.",
        bullets: ["Voice Assistants", "Call Automation", "IVR Replacement", "Voice Analytics", "Real-time Transcription"],
        ctaLabel: "Explore Voice AI",
        ctaHref: "/services/voice-ai",
        accentColor: "#7c3aed",
        visualType: "voice",
        metrics: [
            { label: "Calls Handled", value: "8,204", delta: "+210% this month" },
            { label: "Avg Handle Time", value: "1m 42s", delta: "−58% vs IVR" },
            { label: "Accuracy", value: "98.3%", delta: "Industry leading" },
        ],
    },
    {
        id: "mvp",
        badge: "MVP DEVELOPMENT",
        title: "MVP Development",
        description: "Launch products quickly and validate ideas with real users. From concept to production-ready in weeks, not months.",
        bullets: ["Rapid Prototyping", "Full-Stack Engineering", "Auth & Payments", "Analytics Built-in", "Launch Support"],
        ctaLabel: "Ship Your MVP",
        ctaHref: "/services/mvp",
        accentColor: "#0ea5e9",
        visualType: "code",
        metrics: [
            { label: "Avg Time to Ship", value: "3 wks", delta: "vs 6mo industry avg" },
            { label: "MVPs Launched", value: "34", delta: "+8 this quarter" },
            { label: "Success Rate", value: "91%", delta: "Reached Series A" },
        ],
    },
    {
        id: "saas",
        badge: "SAAS DEVELOPMENT",
        title: "SaaS Product Development",
        description: "Scalable multi-tenant platforms with auth, billing, analytics and team management built in from day one.",
        bullets: ["Multi-Tenant Architecture", "Stripe Billing", "Role-Based Access", "Usage Analytics", "API-First Design"],
        ctaLabel: "Build Your SaaS",
        ctaHref: "/services/saas",
        accentColor: "#0284c7",
        visualType: "dashboard",
        metrics: [
            { label: "Avg MRR at Launch", value: "$24k", delta: "Month 3 median" },
            { label: "Uptime SLA", value: "99.9%", delta: "Guaranteed" },
            { label: "Time to Market", value: "8 wks", delta: "Full SaaS stack" },
        ],
    },
    {
        id: "web-app",
        badge: "WEB APPLICATIONS",
        title: "Web & Business Applications",
        description: "Full-stack web applications engineered for performance, reliability and long-term maintainability.",
        bullets: ["Next.js & React", "REST & GraphQL APIs", "Database Design", "CI/CD Pipelines", "Performance Optimisation"],
        ctaLabel: "Start a Project",
        ctaHref: "/services/web-apps",
        accentColor: "#0369a1",
        visualType: "code",
        metrics: [
            { label: "Lighthouse Score", value: "98/100", delta: "Avg across projects" },
            { label: "Load Time", value: "0.8s", delta: "P95 globally" },
            { label: "Test Coverage", value: "94%", delta: "Automated suite" },
        ],
    },
    {
        id: "ecommerce",
        badge: "E-COMMERCE",
        title: "E-Commerce Development",
        description: "High-converting storefronts built on modern commerce infrastructure — fast, scalable and conversion-optimised.",
        bullets: ["Headless Commerce", "Shopify & Custom", "Payment Gateways", "Inventory Management", "Conversion Optimisation"],
        ctaLabel: "Build Your Store",
        ctaHref: "/services/ecommerce",
        accentColor: "#f59e0b",
        visualType: "ecommerce",
        metrics: [
            { label: "Avg Conversion Lift", value: "+34%", delta: "vs previous store" },
            { label: "Page Speed", value: "0.6s", delta: "LCP score" },
            { label: "Revenue Tracked", value: "$12M+", delta: "Across clients" },
        ],
    },
    {
        id: "commerce-agents",
        badge: "COMMERCE AI",
        title: "AI Powered Commerce Agents",
        description: "Intelligent agents that handle product discovery, upsells, returns and customer support across your store.",
        bullets: ["Product Recommendation", "Cart Recovery", "Returns Automation", "Support Agents", "Upsell Sequences"],
        ctaLabel: "Explore Commerce AI",
        ctaHref: "/services/commerce-agents",
        accentColor: "#d97706",
        visualType: "chat",
        metrics: [
            { label: "AOV Increase", value: "+28%", delta: "With AI upsells" },
            { label: "Cart Recovery", value: "41%", delta: "Abandoned carts" },
            { label: "Support Deflect", value: "78%", delta: "Handled by agent" },
        ],
    },
    {
        id: "erp",
        badge: "ERP & OPERATIONS",
        title: "ERP & Business Operations",
        description: "Unified operations platforms that connect inventory, finance, HR and fulfilment into a single source of truth.",
        bullets: ["Inventory Management", "Financial Reporting", "HR & Payroll", "Fulfilment Tracking", "Custom Dashboards"],
        ctaLabel: "Streamline Operations",
        ctaHref: "/services/erp",
        accentColor: "#b45309",
        visualType: "erp",
        metrics: [
            { label: "Ops Time Saved", value: "38 hrs", delta: "Per week avg" },
            { label: "Data Sources", value: "14", delta: "Unified in one view" },
            { label: "Error Reduction", value: "−91%", delta: "Manual entry errors" },
        ],
    },
    {
        id: "api",
        badge: "API INTEGRATIONS",
        title: "API Integrations",
        description: "Connect any tool, platform or data source. We build robust integrations that keep your entire stack in sync.",
        bullets: ["REST & GraphQL", "Webhook Pipelines", "OAuth & Auth Flows", "Data Transformation", "Real-time Sync"],
        ctaLabel: "Connect Your Stack",
        ctaHref: "/services/api-integrations",
        accentColor: "#10b981",
        visualType: "code",
        metrics: [
            { label: "Integrations Built", value: "200+", delta: "Across all clients" },
            { label: "Avg Sync Latency", value: "120ms", delta: "Real-time pipelines" },
            { label: "Uptime", value: "99.98%", delta: "SLA guaranteed" },
        ],
    },
    {
        id: "cloud",
        badge: "CLOUD INFRASTRUCTURE",
        title: "Cloud Infrastructure",
        description: "Deploy scalable applications with AWS, Docker and Kubernetes. CI/CD pipelines, monitoring and zero-downtime deploys.",
        bullets: ["AWS Architecture", "Docker & Kubernetes", "CI/CD Pipelines", "Auto-scaling", "Observability & Alerts"],
        ctaLabel: "Scale Your Infra",
        ctaHref: "/services/cloud",
        accentColor: "#059669",
        visualType: "cloud",
        metrics: [
            { label: "Infra Cost Saved", value: "−43%", delta: "vs previous setup" },
            { label: "Deploy Frequency", value: "12×/day", delta: "Avg across clients" },
            { label: "MTTR", value: "4 min", delta: "Mean time to recover" },
        ],
    },
    {
        id: "lead-capture",
        badge: "LEAD CAPTURE",
        title: "Lead Capture Systems",
        description: "High-converting forms, funnels and inbound pipelines that turn anonymous visitors into qualified pipeline.",
        bullets: ["Multi-step Forms", "Landing Page Funnels", "Lead Magnets", "CRM Auto-sync", "A/B Testing"],
        ctaLabel: "Capture More Leads",
        ctaHref: "/services/lead-capture",
        accentColor: "#f43f5e",
        visualType: "funnel",
        metrics: [
            { label: "Avg Conversion", value: "12.4%", delta: "+6.1% vs baseline" },
            { label: "Leads Captured", value: "3,820", delta: "Last 30 days" },
            { label: "Cost per Lead", value: "$4.20", delta: "−68% vs paid ads" },
        ],
    },
    {
        id: "lead-qualify",
        badge: "LEAD QUALIFICATION",
        title: "Lead Qualification",
        description: "AI-powered qualification at the top of funnel — automatically separate high-intent leads from noise.",
        bullets: ["BANT Qualification", "AI Intent Scoring", "Disqualification Rules", "Instant Routing", "Slack Alerts"],
        ctaLabel: "Qualify Smarter",
        ctaHref: "/services/lead-qualification",
        accentColor: "#e11d48",
        visualType: "scoring",
        metrics: [
            { label: "Qualify Rate", value: "29.8%", delta: "+11% with AI" },
            { label: "Time to Qualify", value: "< 2s", delta: "vs 4hrs manual" },
            { label: "False Positives", value: "2.1%", delta: "−87% vs rules-only" },
        ],
    },
    {
        id: "lead-score",
        badge: "LEAD SCORING",
        title: "Lead Scoring",
        description: "Predictive models that rank leads by intent, fit and behaviour so your team focuses on what converts.",
        bullets: ["Behavioural Scoring", "Firmographic Fit", "Engagement Signals", "Score Decay", "CRM Sync"],
        ctaLabel: "Score Your Leads",
        ctaHref: "/services/lead-scoring",
        accentColor: "#be123c",
        visualType: "scoring",
        metrics: [
            { label: "Score Accuracy", value: "93%", delta: "Predictive model" },
            { label: "Pipeline Quality", "value": "+47%", delta: "Qualified pipeline" },
            { label: "Close Rate", value: "+31%", delta: "High-score leads" },
        ],
    },
    {
        id: "lead-route",
        badge: "LEAD ROUTING",
        title: "Lead Routing",
        description: "Smart assignment rules that get the right lead to the right rep at the right time — automatically.",
        bullets: ["Round Robin", "Territory Routing", "Skill-based Routing", "Load Balancing", "Escalation Rules"],
        ctaLabel: "Route Intelligently",
        ctaHref: "/services/lead-routing",
        accentColor: "#f43f5e",
        visualType: "funnel",
        metrics: [
            { label: "Response Time", value: "< 5 min", delta: "−94% vs manual" },
            { label: "Routing Accuracy", "value": "99.2%", delta: "Correct assignment" },
            { label: "Rep Utilisation", value: "87%", delta: "+22% balanced load" },
        ],
    },
    {
        id: "sales-auto",
        badge: "SALES AUTOMATION",
        title: "Sales Automation",
        description: "Automated sequences, follow-ups and pipeline operations that keep deals moving without manual effort.",
        bullets: ["Email Sequences", "Task Automation", "Deal Stage Triggers", "Follow-up Cadences", "Pipeline Reporting"],
        ctaLabel: "Automate Sales",
        ctaHref: "/services/sales-automation",
        accentColor: "#e11d48",
        visualType: "ai-workflow",
        metrics: [
            { label: "Emails Automated", value: "18,400", delta: "Last 30 days" },
            { label: "Pipeline Velocity", "value": "+38%", delta: "Faster deal cycles" },
            { label: "Rep Time Saved", value: "12 hrs", delta: "Per rep per week" },
        ],
    },
    {
        id: "crm",
        badge: "CRM WORKFLOWS",
        title: "CRM Workflows",
        description: "Automated CRM hygiene, data enrichment and workflow triggers that keep your pipeline clean and actionable.",
        bullets: ["Data Enrichment", "Duplicate Merging", "Field Automation", "Lifecycle Triggers", "Reporting Dashboards"],
        ctaLabel: "Clean Your CRM",
        ctaHref: "/services/crm-workflows",
        accentColor: "#be123c",
        visualType: "crm",
        metrics: [
            { label: "Data Accuracy", value: "98.4%", delta: "+41% after cleanup" },
            { label: "Records Enriched", "value": "24,100", delta: "Auto-enriched" },
            { label: "Workflows Active", "value": "84", delta: "Running 24/7" },
        ],
    },
];
