/**
 * types/index.ts
 * --------------
 * Shared TypeScript types used across sections and components.
 * Keep domain types here; component-local types stay in their own files.
 */

/** Navigation link item */
export interface NavItem {
    label: string;
    href: string;
    external?: boolean;
}

/** Generic CTA button */
export interface CTAButton {
    label: string;
    href: string;
    variant?: "primary" | "secondary" | "ghost";
}

/** A single feature/benefit item */
export interface Feature {
    id: string;
    icon?: string;
    title: string;
    description: string;
}

/** A testimonial / social proof item */
export interface Testimonial {
    id: string;
    quote: string;
    author: string;
    role: string;
    company: string;
    avatarUrl?: string;
}

/** A pricing tier */
export interface PricingTier {
    id: string;
    name: string;
    price: string;
    period?: string;
    description: string;
    features: string[];
    cta: CTAButton;
    highlighted?: boolean;
}

/** A work/case study item */
export interface WorkItem {
    id: string;
    title: string;
    category: string;
    imageUrl: string;
    href: string;
    tags?: string[];
}

/** A team member */
export interface TeamMember {
    id: string;
    name: string;
    role: string;
    bio?: string;
    avatarUrl?: string;
}
