/**
 * config/site.ts
 * --------------
 * Single source of truth for site-wide metadata, nav links,
 * and any global config values. Import here instead of hardcoding strings.
 */

import { NavItem } from "@/types";

export const siteConfig = {
    name: "Agency",
    description: "We build digital products that move people.",
    url: "https://agency.com",
    ogImage: "/og.png",
} as const;

export const navItems: NavItem[] = [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
];
