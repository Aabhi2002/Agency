"use client";

/**
 * services/ServiceCard.tsx
 * ------------------------
 * Bento card — height driven by content, not grid cell.
 * Grid placement: gridColumn + gridRow span from serviceData.
 * Inner card: height:auto, display:flex, flexDirection:column.
 * Visual block: fixed pixel height, flexShrink:0, overflow:hidden.
 * Animations and hover effects preserved exactly.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ServiceCardData, CardSize } from "./serviceData";
import { visualMap } from "./CardVisuals";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fixed pixel height for the visual area per card size */
const visualHeightByType: Record<CardSize, number> = {
    large: 220,
    wide: 180,
    small: 110,
};

interface ServiceCardProps {
    data: ServiceCardData;
}

export default function ServiceCard({ data }: ServiceCardProps) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.12 });
    const Visual = visualMap[data.visual];
    const visualHeight = visualHeightByType[data.size];
    const isWide = data.size === "wide";

    return (
        // ── Grid item wrapper — column span only, row is auto ──
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: data.delay, ease: EASE }}
            style={{
                gridColumn: `span ${data.colSpan}`,
            }}
        >
            {/* ── Card shell — height:auto, content drives size ── */}
            <motion.div
                className="group"
                style={{
                    height: "auto",
                    background: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.06)",
                    borderRadius: 20,
                    padding: 20,
                    boxShadow: "0px 4px 24px rgba(0,0,0,0.04)",
                    display: "flex",
                    flexDirection: isWide ? "row" : "column",
                    gap: isWide ? 32 : 0,
                    position: "relative",
                    overflow: "hidden",
                    cursor: "pointer",
                }}
                whileHover={{
                    y: -8,
                    boxShadow: "0px 24px 60px rgba(0,0,0,0.10)",
                }}
                transition={{ duration: 0.25, ease: EASE }}
            >
                {/* Accent top-edge line — appears on hover */}
                <motion.div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 20,
                        right: 20,
                        height: 2,
                        borderRadius: "0 0 4px 4px",
                        background: data.accentColor,
                        opacity: 0,
                    }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                />

                {/* ── Text block — flex:0 auto, never grows ── */}
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                        flex: "0 0 auto",
                        width: isWide ? 340 : "100%",
                        zIndex: 1,
                    }}
                >
                    <span style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: data.accentColor,
                    }}>
                        {data.label}
                    </span>

                    <h3 style={{
                        fontSize: isWide ? 22 : 18,
                        fontWeight: 700,
                        color: "#0f172a",
                        margin: 0,
                        lineHeight: 1.2,
                        letterSpacing: "-0.3px",
                    }}>
                        {data.title}
                    </h3>

                    <p style={{
                        fontSize: 13,
                        lineHeight: 1.65,
                        color: "#64748b",
                        margin: 0,
                        maxWidth: isWide ? 300 : "100%",
                    }}>
                        {data.description}
                    </p>

                    <motion.a
                        href={data.href}
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                            fontSize: 12,
                            fontWeight: 600,
                            color: data.accentColor,
                            textDecoration: "none",
                            paddingTop: 4,
                        }}
                    >
                        Explore
                        <motion.span
                            style={{ display: "flex" }}
                            initial={{ x: 0 }}
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.18 }}
                        >
                            <ArrowRight size={12} strokeWidth={2.5} />
                        </motion.span>
                    </motion.a>
                </div>

                {/* ── Visual block — fixed height, flexShrink:0 ── */}
                <div
                    style={{
                        width: "100%",
                        height: visualHeight,
                        flexShrink: 0,
                        overflow: "hidden",
                        borderRadius: 18,
                        marginTop: isWide ? 0 : 16,
                    }}
                >
                    <div style={{ width: "100%", height: "100%" }}>
                        <Visual />
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
