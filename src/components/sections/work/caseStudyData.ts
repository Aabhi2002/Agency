/**
 * work/caseStudyData.ts
 * ---------------------
 * Static data for the Featured Work / Case Studies section.
 */

export interface ResultPill {
    value: string;
    label: string;
    color: string;
}

export interface CaseStudy {
    id: string;
    label: string;
    title: string;
    description: string;
    results: ResultPill[];
    tags: string[];
    href: string;
    accentColor: string;
    visualType: "voice-workflow" | "appointment-workflow" | "rag-platform";
    size: "large" | "small";
}

export const caseStudies: CaseStudy[] = [
    {
        id: "voice-agent",
        label: "AI Voice Agent",
        title: "AI Voice Qualification Agent",
        description:
            "Voice AI system that qualifies inbound leads, captures structured responses and routes customers to the right sales rep — fully automated, 24/7.",
        results: [
            { value: "+127%", label: "Qualified Leads", color: "#10b981" },
            { value: "38 hrs", label: "Saved Weekly", color: "#6366f1" },
            { value: "1,247", label: "Calls Automated", color: "#f59e0b" },
        ],
        tags: ["Voice AI", "Lead Qualification", "Automation"],
        href: "/work/voice-qualification-agent",
        accentColor: "#6366f1",
        visualType: "voice-workflow",
        size: "large",
    },
    {
        id: "appointment",
        label: "AI Automation",
        title: "AI Appointment Workflow",
        description:
            "Automated appointment booking with AI intent detection and calendar integrations — zero manual scheduling.",
        results: [
            { value: "+42%", label: "Faster Booking", color: "#10b981" },
        ],
        tags: ["Booking AI", "Calendar API", "Workflow"],
        href: "/work/appointment-workflow",
        accentColor: "#0ea5e9",
        visualType: "appointment-workflow",
        size: "small",
    },
    {
        id: "rag",
        label: "AI Platform",
        title: "RAG Knowledge Platform",
        description:
            "Semantic search and AI document assistant that lets teams query internal knowledge bases in natural language.",
        results: [
            { value: "3×", label: "Faster Retrieval", color: "#f59e0b" },
        ],
        tags: ["RAG", "Semantic Search", "LLM"],
        href: "/work/rag-knowledge-platform",
        accentColor: "#8b5cf6",
        visualType: "rag-platform",
        size: "small",
    },
];
