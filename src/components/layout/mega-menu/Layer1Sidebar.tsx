"use client";

/**
 * Layer1Sidebar.tsx
 * -----------------
 * Left 25% — main category list.
 * Each row: icon + label + right chevron.
 * Active state: light indigo background.
 * Hover: translateX(6px) + #F3F5F9 background.
 */

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import type { Category } from "./menuData";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Layer1SidebarProps {
    categories: Category[];
    activeCategoryId: string;
    onHover: (id: string) => void;
}

export default function Layer1Sidebar({
    categories,
    activeCategoryId,
    onHover,
}: Layer1SidebarProps) {
    return (
        <div
            style={{
                width: "100%",
                height: "100%",
                background: "#FAFAFA",
                borderRight: "1px solid rgba(0,0,0,0.06)",
                padding: 24,
                display: "flex",
                flexDirection: "column",
                gap: 4,
                justifyContent: "center",
                overflow: "hidden",
            }}
        >
            {/* Header label */}
            <p
                style={{
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#94a3b8",
                    marginBottom: 12,
                    paddingLeft: 12,
                }}
            >
                Services
            </p>

            {categories.map((cat, i) => {
                const isActive = cat.id === activeCategoryId;
                return (
                    <motion.div
                        key={cat.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.3, ease: EASE }}
                        onMouseEnter={() => onHover(cat.id)}
                        style={{ position: "relative" }}
                    >
                        <motion.div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                                height: 52,
                                paddingLeft: 12,
                                paddingRight: 10,
                                borderRadius: 14,
                                cursor: "pointer",
                                background: isActive ? "rgba(99,102,241,0.08)" : "transparent",
                                border: isActive ? "1px solid rgba(99,102,241,0.15)" : "1px solid transparent",
                                transition: "background 0.18s ease, border-color 0.18s ease",
                            }}
                            whileHover={!isActive ? { x: 6, backgroundColor: "#F3F5F9" } : { x: 0 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                        >
                            {/* Icon */}
                            <div
                                style={{
                                    width: 34,
                                    height: 34,
                                    borderRadius: 10,
                                    flexShrink: 0,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background: isActive ? "rgba(99,102,241,0.12)" : "rgba(0,0,0,0.04)",
                                    transition: "background 0.18s ease",
                                }}
                            >
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke={isActive ? "#6366f1" : "#64748b"}
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d={cat.iconPath} />
                                </svg>
                            </div>

                            {/* Label */}
                            <span
                                style={{
                                    flex: 1,
                                    fontSize: 13,
                                    fontWeight: isActive ? 600 : 500,
                                    color: isActive ? "#4f46e5" : "#1e293b",
                                    lineHeight: 1.3,
                                    transition: "color 0.18s ease",
                                }}
                            >
                                {cat.label}
                            </span>

                            {/* Chevron */}
                            <ChevronRight
                                size={14}
                                strokeWidth={2.5}
                                style={{
                                    color: isActive ? "#6366f1" : "#cbd5e1",
                                    flexShrink: 0,
                                    transition: "color 0.18s ease",
                                }}
                            />
                        </motion.div>
                    </motion.div>
                );
            })}

            {/* Bottom CTA */}
            <div
                style={{
                    marginTop: "auto",
                    paddingTop: 20,
                    borderTop: "1px solid rgba(0,0,0,0.06)",
                }}
            >
                <div
                    style={{
                        background: "rgba(99,102,241,0.06)",
                        borderRadius: 12,
                        padding: "12px 14px",
                        border: "1px solid rgba(99,102,241,0.1)",
                    }}
                >
                    <p style={{ fontSize: 11, color: "#64748b", margin: 0, lineHeight: 1.5 }}>
                        Not sure what you need?
                    </p>
                    <a
                        href="/contact"
                        style={{
                            fontSize: 12,
                            fontWeight: 600,
                            color: "#6366f1",
                            textDecoration: "none",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            marginTop: 4,
                        }}
                    >
                        Let&apos;s discuss your project →
                    </a>
                </div>
            </div>
        </div>
    );
}
