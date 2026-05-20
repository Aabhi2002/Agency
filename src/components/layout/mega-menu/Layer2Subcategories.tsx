"use client";

/**
 * Layer2Subcategories.tsx
 * -----------------------
 * Middle 30% — sub-services for the active category.
 * Animates in from the right when category changes.
 * Each item: icon dot + title + description + arrow.
 * Hover: translateX(6px) + #F7F8FC background.
 */

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Category, SubItem } from "./menuData";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Layer2Props {
    category: Category;
    activeItemId: string;
    onHover: (item: SubItem) => void;
}

export default function Layer2Subcategories({
    category,
    activeItemId,
    onHover,
}: Layer2Props) {
    return (
        <div
            style={{
                width: "100%",
                height: "100%",
                borderRight: "1px solid rgba(0,0,0,0.06)",
                padding: "28px 20px",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
            }}
        >
            <AnimatePresence mode="wait">
                <motion.div
                    key={category.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    style={{ display: "flex", flexDirection: "column", height: "100%" }}
                >
                    {/* Category heading */}
                    <div style={{ marginBottom: 20 }}>
                        <p
                            style={{
                                fontSize: 10,
                                fontWeight: 700,
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                color: "#94a3b8",
                                margin: 0,
                                marginBottom: 4,
                            }}
                        >
                            {category.label}
                        </p>
                        <div
                            style={{
                                width: 28,
                                height: 2,
                                borderRadius: 1,
                                background: "#6366f1",
                                opacity: 0.5,
                            }}
                        />
                    </div>

                    {/* Sub-items */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
                        {category.items.map((item, i) => {
                            const isActive = item.id === activeItemId;
                            return (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, x: 12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.04, duration: 0.25, ease: EASE }}
                                    onMouseEnter={() => onHover(item)}
                                >
                                    <motion.a
                                        href={item.href}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 12,
                                            padding: "12px 14px",
                                            borderRadius: 14,
                                            textDecoration: "none",
                                            background: isActive ? "rgba(99,102,241,0.06)" : "transparent",
                                            border: isActive ? "1px solid rgba(99,102,241,0.12)" : "1px solid transparent",
                                            transition: "background 0.15s ease, border-color 0.15s ease",
                                            cursor: "pointer",
                                        }}
                                        whileHover={!isActive ? { x: 6, backgroundColor: "#F7F8FC" } : {}}
                                        transition={{ duration: 0.18, ease: "easeOut" }}
                                    >
                                        {/* Dot indicator */}
                                        <div
                                            style={{
                                                width: 7,
                                                height: 7,
                                                borderRadius: "50%",
                                                flexShrink: 0,
                                                background: isActive ? "#6366f1" : "#cbd5e1",
                                                boxShadow: isActive ? "0 0 6px rgba(99,102,241,0.5)" : "none",
                                                transition: "background 0.15s ease, box-shadow 0.15s ease",
                                            }}
                                        />

                                        {/* Text */}
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <div
                                                style={{
                                                    fontSize: 13,
                                                    fontWeight: isActive ? 600 : 500,
                                                    color: isActive ? "#4f46e5" : "#1e293b",
                                                    lineHeight: 1.3,
                                                    marginBottom: 2,
                                                    transition: "color 0.15s ease",
                                                }}
                                            >
                                                {item.label}
                                            </div>
                                            <div
                                                style={{
                                                    fontSize: 11,
                                                    color: "#94a3b8",
                                                    lineHeight: 1.4,
                                                    whiteSpace: "nowrap",
                                                    overflow: "hidden",
                                                    textOverflow: "ellipsis",
                                                }}
                                            >
                                                {item.description}
                                            </div>
                                        </div>

                                        {/* Arrow */}
                                        <motion.span
                                            style={{
                                                display: "flex",
                                                flexShrink: 0,
                                                color: isActive ? "#6366f1" : "#cbd5e1",
                                                transition: "color 0.15s ease",
                                            }}
                                            animate={isActive ? { x: 2 } : { x: 0 }}
                                        >
                                            <ArrowRight size={13} strokeWidth={2.5} />
                                        </motion.span>
                                    </motion.a>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
