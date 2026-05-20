"use client";

/**
 * sections/Services.tsx
 * ---------------------
 * Services Snapshot — asymmetric bento grid.
 * 5 cards: large/small, wide, small/large.
 * Mixed heights: 420 / 280 / 240px.
 * Each card has a JSX-drawn visual mockup.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { services } from "./services/serviceData";
import ServiceCard from "./services/ServiceCard";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Services() {
    const headerRef = useRef<HTMLDivElement>(null);
    const headerInView = useInView(headerRef, { once: true, amount: 0.4 });

    return (
        <section
            style={{
                background: "#f8fafc",
                paddingTop: 120,
                paddingBottom: 120,
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Responsive grid overrides */}
            <style>{`
                @media (max-width: 1023px) {
                    .services-grid {
                        grid-template-columns: repeat(6, 1fr) !important;
                    }
                    .services-grid > * {
                        grid-column: span 6 !important;
                        grid-row: auto !important;
                    }
                }
                @media (max-width: 767px) {
                    .services-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .services-grid > * {
                        grid-column: span 1 !important;
                        grid-row: auto !important;
                    }
                }
            `}</style>
            {/* Subtle grid texture */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                        "linear-gradient(rgba(0,0,0,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.022) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                    pointerEvents: "none",
                }}
            />

            <div
                style={{
                    maxWidth: 1400,
                    margin: "0 auto",
                    paddingLeft: 32,
                    paddingRight: 32,
                    position: "relative",
                }}
            >
                {/* ── Section header ── */}
                <motion.div
                    ref={headerRef}
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 20,
                        marginBottom: 64,
                    }}
                >
                    {/* Label */}
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={headerInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, ease: EASE }}
                        style={{
                            fontSize: 13,
                            fontWeight: 700,
                            letterSpacing: "2px",
                            textTransform: "uppercase",
                            color: "#6366f1",
                            margin: 0,
                        }}
                    >
                        Services
                    </motion.p>

                    {/* Heading + description — side by side */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "flex-end",
                            justifyContent: "space-between",
                            gap: 48,
                            flexWrap: "wrap",
                        }}
                    >
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={headerInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
                            style={{
                                fontSize: 48,
                                fontWeight: 700,
                                lineHeight: 1.1,
                                letterSpacing: "-1px",
                                color: "#0f172a",
                                margin: 0,
                                maxWidth: 480,
                            }}
                        >
                            What we{" "}
                            <span style={{ color: "#6366f1" }}>build.</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={headerInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
                            style={{
                                fontSize: 17,
                                lineHeight: 1.8,
                                color: "#64748b",
                                maxWidth: 520,
                                margin: 0,
                            }}
                        >
                            From AI agents and automation systems to SaaS products and growth
                            infrastructure — we build scalable systems that solve real business
                            problems.
                        </motion.p>
                    </div>
                </motion.div>

                {/* ── Bento grid — column spans only, rows auto-sized by content ── */}
                <div
                    className="services-grid"
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
                        columnGap: "32px",
                        rowGap: "32px",
                    }}
                >
                    {services.map((service) => (
                        <ServiceCard key={service.id} data={service} />
                    ))}
                </div>
            </div>
        </section>
    );
}
