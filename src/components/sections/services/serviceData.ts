/**
 * services/serviceData.ts
 * -----------------------
 * Bento card data for the Services Snapshot section.
 * Visual type drives which JSX mockup renders inside each card.
 *
 * Card height = rowSpan × 20px  (gridAutoRows: 20px in Services.tsx)
 */

export type CardSize = "large" | "wide" | "small";
export type VisualType = "ai-workflow" | "product-dash" | "crm-pipeline" | "cloud-arch" | "commerce-analytics";

export interface ServiceCardData {
    id: string;
    label: string;
    title: string;
    description: string;
    href: string;
    size: CardSize;
    visual: VisualType;
    accentColor: string;
    /** CSS grid column span out of 12 */
    colSpan: number;
    /** CSS grid row span — height = rowSpan × 20px */
    rowSpan: number;
    delay: number;
}

export const services: ServiceCardData[] = [
    {
        id: "ai",
        label: "AI & Automation",
        title: "AI Solutions",
        description: "AI agents, automation systems, RAG applications and voice AI that eliminate manual work and scale operations.",
        href: "/services/ai",
        size: "large",
        visual: "ai-workflow",
        accentColor: "#6366f1",
        colSpan: 7,
        rowSpan: 18,   // 18 × 20px = 360px
        delay: 0,
    },
    {
        id: "growth",
        label: "Revenue Growth",
        title: "Growth Systems",
        description: "Lead capture, qualification, routing and CRM automation that turns traffic into pipeline.",
        href: "/services/growth",
        size: "small",
        visual: "crm-pipeline",
        accentColor: "#f43f5e",
        colSpan: 5,
        rowSpan: 12,   // 12 × 20px = 240px
        delay: 0.08,
    },
    {
        id: "product",
        label: "Engineering",
        title: "Product Development",
        description: "MVPs, SaaS products and business applications — from architecture to production in weeks.",
        href: "/services/product",
        size: "wide",
        visual: "product-dash",
        accentColor: "#0ea5e9",
        colSpan: 12,
        rowSpan: 15,   // 15 × 20px = 300px
        delay: 0.14,
    },
    {
        id: "infra",
        label: "Infrastructure",
        title: "Integrations & Infrastructure",
        description: "API integrations, AWS, Docker and Kubernetes — the plumbing that keeps everything running.",
        href: "/services/infrastructure",
        size: "small",
        visual: "cloud-arch",
        accentColor: "#10b981",
        colSpan: 5,
        rowSpan: 12,   // 12 × 20px = 240px
        delay: 0.2,
    },
    {
        id: "commerce",
        label: "Commerce",
        title: "Commerce Solutions",
        description: "E-commerce platforms and AI commerce agents that increase conversion and automate customer journeys.",
        href: "/services/commerce",
        size: "large",
        visual: "commerce-analytics",
        accentColor: "#f59e0b",
        colSpan: 7,
        rowSpan: 15,   // 15 × 20px = 300px
        delay: 0.26,
    },
];
