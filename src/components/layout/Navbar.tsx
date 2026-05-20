"use client";

/**
 * layout/Navbar.tsx
 * -----------------
 * Sticky top navbar — 80px height.
 * Transparent over hero, blurred dark on scroll.
 * Contains logo, nav links, Services mega menu trigger, CTA.
 */

import { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";
import MegaMenu from "./mega-menu/MegaMenu";

const NAV_LINKS = [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Pricing", href: "#pricing" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const navRef = useRef<HTMLElement>(null);
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Mount guard for portal (SSR safe)
    useEffect(() => { setMounted(true); }, []);

    // Scroll detection
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close mega menu on outside click
    // Note: MegaMenu is portalled outside <nav>, so we check both refs
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            const target = e.target as Node;
            // Don't close if click is inside the nav (trigger button)
            if (navRef.current && navRef.current.contains(target)) return;
            // Don't close if click is inside the portalled mega menu
            const megaMenuEl = document.getElementById("mega-menu-portal");
            if (megaMenuEl && megaMenuEl.contains(target)) return;
            setMenuOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    // Close on Escape
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMenuOpen(false);
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, []);

    const handleServicesEnter = useCallback(() => {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        setMenuOpen(true);
    }, []);

    const handleServicesLeave = useCallback(() => {
        closeTimer.current = setTimeout(() => setMenuOpen(false), 120);
    }, []);

    const handleMenuEnter = useCallback(() => {
        if (closeTimer.current) clearTimeout(closeTimer.current);
    }, []);

    const handleMenuLeave = useCallback(() => {
        closeTimer.current = setTimeout(() => setMenuOpen(false), 120);
    }, []);

    return (
        <>
            <nav
                ref={navRef}
                className="fixed inset-x-0 top-0 z-40 transition-all duration-300"
                style={{
                    height: 80,
                    backdropFilter: scrolled ? "blur(16px)" : "none",
                    WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
                    background: scrolled ? "rgba(7,25,54,0.75)" : "transparent",
                    borderBottom: scrolled
                        ? "1px solid rgba(255,255,255,0.08)"
                        : "1px solid transparent",
                }}
            >
                <div
                    className="flex h-full items-center justify-between"
                    style={{
                        maxWidth: 1400,
                        margin: "0 auto",
                        paddingLeft: 32,
                        paddingRight: 32,
                    }}
                >
                    {/* ── Logo ── */}
                    <a
                        href="/"
                        className="flex items-center gap-2.5 select-none"
                        style={{ textDecoration: "none" }}
                    >
                        {/* Wordmark with geometric accent */}
                        <div className="flex items-center gap-2">
                            <div
                                className="flex items-center justify-center rounded-[8px]"
                                style={{
                                    width: 32,
                                    height: 32,
                                    background:
                                        "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                                }}
                            >
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M3 13L8 3L13 13"
                                        stroke="white"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M5 9.5H11"
                                        stroke="white"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>
                            <span
                                className="text-[17px] font-semibold tracking-tight"
                                style={{ color: "#ffffff" }}
                            >
                                Agency
                            </span>
                        </div>
                    </a>

                    {/* ── Desktop Nav ── */}
                    <div
                        className="hidden items-center lg:flex"
                        style={{ gap: 36 }}
                    >
                        {NAV_LINKS.map((link) => (
                            <NavLink key={link.href} href={link.href} label={link.label} />
                        ))}

                        {/* Services trigger — no relative wrapper, menu is fixed to viewport */}
                        <button
                            className="group flex items-center gap-1.5 outline-none"
                            style={{
                                fontSize: 15,
                                fontWeight: 500,
                                color: "rgba(255,255,255,0.85)",
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                                padding: 0,
                            }}
                            aria-expanded={menuOpen}
                            aria-haspopup="true"
                            onMouseEnter={handleServicesEnter}
                            onMouseLeave={handleServicesLeave}
                        >
                            <span className="relative">
                                Services
                                {/* Underline animation */}
                                <span
                                    className="absolute -bottom-0.5 left-0 h-px w-0 transition-all duration-200 group-hover:w-full"
                                    style={{ background: "rgba(255,255,255,0.5)" }}
                                />
                            </span>
                            <motion.span
                                animate={{ rotate: menuOpen ? 180 : 0 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                style={{ display: "flex", color: "rgba(255,255,255,0.5)" }}
                            >
                                <ChevronDown size={14} strokeWidth={2.5} />
                            </motion.span>
                        </button>
                    </div>

                    {/* ── Right side ── */}
                    <div className="hidden items-center gap-4 lg:flex">
                        {/* Ghost link */}
                        <a
                            href="#contact"
                            className="text-[15px] font-medium transition-colors duration-150"
                            style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}
                            onMouseEnter={(e) =>
                                (e.currentTarget.style.color = "rgba(255,255,255,0.95)")
                            }
                            onMouseLeave={(e) =>
                                (e.currentTarget.style.color = "rgba(255,255,255,0.6)")
                            }
                        >
                            Contact
                        </a>

                        {/* CTA button */}
                        <CTAButton />
                    </div>

                    {/* ── Mobile hamburger ── */}
                    <button
                        className="flex items-center justify-center lg:hidden"
                        style={{
                            width: 40,
                            height: 40,
                            background: "rgba(255,255,255,0.08)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: 10,
                            color: "#ffffff",
                            cursor: "pointer",
                        }}
                        onClick={() => setMobileOpen((v) => !v)}
                        aria-label="Toggle menu"
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            {mobileOpen ? (
                                <motion.span
                                    key="close"
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.15 }}
                                >
                                    <X size={18} />
                                </motion.span>
                            ) : (
                                <motion.span
                                    key="open"
                                    initial={{ rotate: 90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: -90, opacity: 0 }}
                                    transition={{ duration: 0.15 }}
                                >
                                    <Menu size={18} />
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </button>
                </div>
            </nav>

            {/* ── Mega menu — portalled to document.body, escapes nav stacking context ── */}
            {mounted && createPortal(
                <div
                    id="mega-menu-portal"
                    onMouseEnter={handleMenuEnter}
                    onMouseLeave={handleMenuLeave}
                >
                    <AnimatePresence>
                        {menuOpen && <MegaMenu isOpen={menuOpen} />}
                    </AnimatePresence>
                </div>,
                document.body
            )}

            {/* ── Mobile drawer ── */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-x-0 z-30 lg:hidden"
                        style={{
                            top: 80,
                            background: "rgba(7,25,54,0.97)",
                            backdropFilter: "blur(20px)",
                            borderBottom: "1px solid rgba(255,255,255,0.08)",
                            padding: "24px 32px 32px",
                        }}
                    >
                        <div className="flex flex-col gap-1">
                            {[...NAV_LINKS, { label: "Services", href: "#services" }, { label: "Contact", href: "#contact" }].map(
                                (link, i) => (
                                    <motion.a
                                        key={link.href}
                                        href={link.href}
                                        initial={{ opacity: 0, x: -12 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05, duration: 0.25 }}
                                        className="rounded-xl px-4 py-3 text-[15px] font-medium"
                                        style={{
                                            color: "rgba(255,255,255,0.8)",
                                            textDecoration: "none",
                                        }}
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        {link.label}
                                    </motion.a>
                                )
                            )}
                            <div className="mt-4">
                                <CTAButton fullWidth />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

/* ─────────────────────────────────────────
   Sub-components (kept in same file — small enough)
───────────────────────────────────────── */

function NavLink({ href, label }: { href: string; label: string }) {
    return (
        <a
            href={href}
            className="group relative text-[15px] font-medium outline-none"
            style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}
        >
            {label}
            {/* Animated underline */}
            <span
                className="absolute -bottom-0.5 left-0 h-px w-0 transition-all duration-200 group-hover:w-full"
                style={{ background: "rgba(255,255,255,0.5)" }}
            />
        </a>
    );
}

function CTAButton({ fullWidth = false }: { fullWidth?: boolean }) {
    return (
        <motion.a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 font-medium"
            style={{
                height: 48,
                paddingLeft: 24,
                paddingRight: 24,
                borderRadius: 12,
                fontSize: 15,
                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                color: "#ffffff",
                textDecoration: "none",
                width: fullWidth ? "100%" : "auto",
                boxShadow: "0 4px 24px rgba(99,102,241,0.35)",
            }}
            whileHover={{
                y: -2,
                scale: 1.02,
                boxShadow: "0 8px 32px rgba(99,102,241,0.45)",
            }}
            whileTap={{ scale: 0.98, y: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
        >
            Get Started
            <ArrowRight size={15} strokeWidth={2.5} />
        </motion.a>
    );
}
