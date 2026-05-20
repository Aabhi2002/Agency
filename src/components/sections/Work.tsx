"use client";

/**
 * sections/Work.tsx
 * -----------------
 * Featured Work / Case Studies section.
 * Layout: one large card (full width) + two equal small cards below.
 * Each card has a JSX-drawn visual mockup — no stock images.
 * Scroll-triggered entrance, hover lift + visual zoom.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { caseStudies, type CaseStudy } from "./work/caseStudyData";
import { visualMap } from "./work/CaseStudyVisuals";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ─── Large card ─────────────────────────────────────────── */
function LargeCard({ study, inView }: { study: CaseStudy; inView: boolean }) {
    const Visual = visualMap[study.visualType];

    return (
        <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0, ease: EASE }}
        >
            <motion.div
                style={{
                    background: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.06)",
                    borderRadius: 24,
                    overflow: "hidden",
                    boxShadow: "0px 4px 24px rgba(0,0,0,0.04)",
                    display: "grid",
                    gridTemplateColumns: "1fr 1.4fr",
                    minHeight: 520,
                    cursor: "pointer",
                }}
                whileHover={{ y: -8, boxShadow: "0px 28px 64px rgba(0,0,0,0.10)" }}
                transition={{ duration: 0.28, ease: EASE }}
            >
                {/* Left — copy */}
                <div
                    style={{
                        padding: "48px 44px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 20,
                        borderRight: "1px solid rgba(0,0,0,0.06)",
                    }}
                >
                    {/* Label */}
                    <span
                        style={{
                            fontSize: 11,
                            fontWeight: 700,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            color: study.accentColor,
                        }}
                    >
                        {study.label}
                    </span>

                    {/* Title */}
                    <h3
                        style={{
                            fontSize: 32,
                            fontWeight: 700,
                            color: "#0f172a",
                            margin: 0,
                            lineHeight: 1.15,
                            letterSpacing: "-0.5px",
                        }}
                    >
                        {study.title}
                    </h3>

                    {/* Description */}
                    <p
                        style={{
                            fontSize: 15,
                            lineHeight: 1.75,
                            color: "#64748b",
                            margin: 0,
                            maxWidth: 380,
                        }}
                    >
                        {study.description}
                    </p>

                    {/* Result pills */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
                        {study.results.map((r) => (
                            <div
                                key={r.label}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 12,
                                }}
                            >
                                <span
                                    style={{
                                        fontSize: 22,
                                        fontWeight: 800,
                                        color: r.color,
                                        lineHeight: 1,
                                        minWidth: 72,
                                    }}
                                >
                                    {r.value}
                                </span>
                                <span style={{ fontSize: 13, color: "#64748b", fontWeight: 500 }}>
                                    {r.label}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Tags */}
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 4 }}>
                        {study.tags.map((tag) => (
                            <span
                                key={tag}
                                style={{
                                    fontSize: 11,
                                    fontWeight: 500,
                                    padding: "4px 10px",
                                    borderRadius: 999,
                                    background: "rgba(0,0,0,0.04)",
                                    color: "#64748b",
                                    border: "1px solid rgba(0,0,0,0.06)",
                                }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* CTA */}
                    <motion.a
                        href={study.href}
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            fontSize: 14,
                            fontWeight: 600,
                            color: study.accentColor,
                            textDecoration: "none",
                            marginTop: "auto",
                        }}
                        whileHover={{ x: 3 }}
                        transition={{ duration: 0.18 }}
                    >
                        View Case Study
                        <motion.span
                            style={{ display: "flex" }}
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.18 }}
                        >
                            <ArrowRight size={15} strokeWidth={2.5} />
                        </motion.span>
                    </motion.a>
                </div>

                {/* Right — visual */}
                <div
                    style={{
                        background: "#f8fafc",
                        padding: 36,
                        display: "flex",
                        alignItems: "stretch",
                        overflow: "hidden",
                    }}
                >
                    <motion.div
                        style={{ width: "100%", height: "100%" }}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.4, ease: EASE }}
                    >
                        <Visual />
                    </motion.div>
                </div>
            </motion.div>
        </motion.div>
    );
}

/* ─── Small card ─────────────────────────────────────────── */
function SmallCard({ study, delay, inView }: { study: CaseStudy; delay: number; inView: boolean }) {
    const Visual = visualMap[study.visualType];

    return (
        <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay, ease: EASE }}
        >
            <motion.div
                style={{
                    background: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.06)",
                    borderRadius: 24,
                    overflow: "hidden",
                    boxShadow: "0px 4px 24px rgba(0,0,0,0.04)",
                    display: "flex",
                    flexDirection: "column",
                    height: 380,
                    cursor: "pointer",
                }}
                whileHover={{ y: -8, boxShadow: "0px 28px 64px rgba(0,0,0,0.10)" }}
                transition={{ duration: 0.28, ease: EASE }}
            >
                {/* Visual area */}
                <div
                    style={{
                        flex: 1,
                        background: "#f8fafc",
                        padding: 24,
                        overflow: "hidden",
                        borderBottom: "1px solid rgba(0,0,0,0.06)",
                    }}
                >
                    <motion.div
                        style={{ width: "100%", height: "100%" }}
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.4, ease: EASE }}
                    >
                        <Visual />
                    </motion.div>
                </div>

                {/* Copy area */}
                <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
                    <span
                        style={{
                            fontSize: 10,
                            fontWeight: 700,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            color: study.accentColor,
                        }}
                    >
                        {study.label}
                    </span>

                    <h3
                        style={{
                            fontSize: 18,
                            fontWeight: 700,
                            color: "#0f172a",
                            margin: 0,
                            lineHeight: 1.25,
                            letterSpacing: "-0.2px",
                        }}
                    >
                        {study.title}
                    </h3>

                    <p style={{ fontSize: 13, lineHeight: 1.65, color: "#64748b", margin: 0 }}>
                        {study.description}
                    </p>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
                        {/* Result pill */}
                        {study.results[0] && (
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                <span style={{ fontSize: 18, fontWeight: 800, color: study.results[0].color, lineHeight: 1 }}>
                                    {study.results[0].value}
                                </span>
                                <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 500 }}>
                                    {study.results[0].label}
                                </span>
                            </div>
                        )}

                        {/* Arrow CTA */}
                        <motion.a
                            href={study.href}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: 32,
                                height: 32,
                                borderRadius: 10,
                                background: `${study.accentColor}12`,
                                color: study.accentColor,
                                textDecoration: "none",
                                flexShrink: 0,
                            }}
                            whileHover={{ x: 3, backgroundColor: `${study.accentColor}20` }}
                            transition={{ duration: 0.18 }}
                        >
                            <ArrowRight size={14} strokeWidth={2.5} />
                        </motion.a>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

/* ─── Section ────────────────────────────────────────────── */
export default function Work() {
    const headerRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const headerInView = useInView(headerRef, { once: true, amount: 0.4 });
    const gridInView = useInView(gridRef, { once: true, amount: 0.08 });

    const large = caseStudies.find((c) => c.size === "large")!;
    const smalls = caseStudies.filter((c) => c.size === "small");

    return (
        <section
            style={{
                background: "#ffffff",
                paddingTop: 120,
                paddingBottom: 120,
                position: "relative",
            }}
        >
            <div
                style={{
                    maxWidth: 1400,
                    margin: "0 auto",
                    paddingLeft: 32,
                    paddingRight: 32,
                }}
            >
                {/* ── Header ── */}
                <motion.div
                    ref={headerRef}
                    style={{
                        display: "flex",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        gap: 40,
                        marginBottom: 64,
                        flexWrap: "wrap",
                    }}
                >
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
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
                            Case Studies
                        </motion.p>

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
                            }}
                        >
                            Systems we&apos;ve{" "}
                            <span style={{ color: "#6366f1" }}>built.</span>
                        </motion.h2>
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={headerInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
                        style={{
                            fontSize: 17,
                            lineHeight: 1.8,
                            color: "#64748b",
                            maxWidth: 480,
                            margin: 0,
                        }}
                    >
                        Real AI products, automation systems and scalable platforms built
                        for businesses that needed to move fast.
                    </motion.p>
                </motion.div>

                {/* ── Cards ── */}
                <div ref={gridRef} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                    {/* Large card — full width */}
                    <LargeCard study={large} inView={gridInView} />

                    {/* Two small cards */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                        {smalls.map((study, i) => (
                            <SmallCard key={study.id} study={study} delay={0.1 + i * 0.1} inView={gridInView} />
                        ))}
                    </div>
                </div>

                {/* ── View all CTA ── */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={gridInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
                    style={{ display: "flex", justifyContent: "center", marginTop: 56 }}
                >
                    <motion.a
                        href="/work"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            height: 48,
                            paddingLeft: 28,
                            paddingRight: 28,
                            borderRadius: 12,
                            fontSize: 14,
                            fontWeight: 600,
                            color: "#0f172a",
                            textDecoration: "none",
                            border: "1px solid rgba(0,0,0,0.1)",
                            background: "transparent",
                        }}
                        whileHover={{
                            y: -2,
                            borderColor: "rgba(0,0,0,0.2)",
                            background: "rgba(0,0,0,0.02)",
                        }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                    >
                        View all case studies
                        <ArrowRight size={15} strokeWidth={2.5} />
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
