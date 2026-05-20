"use client";

/**
 * mega-menu/MegaMenu.tsx
 * ----------------------
 * 3-Layer Progressive Mega Menu.
 * Layer 1 (25%) — main categories sidebar.
 * Layer 2 (30%) — sub-services for active category.
 * Layer 3 (45%) — dynamic preview panel.
 *
 * State: activeCategoryId + activePreviewId.
 * Hovering a category → updates Layer 2 + resets preview to category default.
 * Hovering a sub-item → updates Layer 3 preview only.
 */

import { useState, useCallback } from "react";
import { motion, type Variants } from "framer-motion";
import { categories, type SubItem } from "./menuData";
import Layer1Sidebar from "./Layer1Sidebar";
import Layer2Subcategories from "./Layer2Subcategories";
import Layer3Preview from "./Layer3Preview";

interface MegaMenuProps {
    isOpen: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const menuVariants: Variants = {
    hidden: {
        opacity: 0,
        scale: 0.98,
        x: "-50%",
        y: -20,
        filter: "blur(4px)",
    },
    visible: {
        opacity: 1,
        scale: 1,
        x: "-50%",
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.35, ease: EASE },
    },
    exit: {
        opacity: 0,
        scale: 0.98,
        x: "-50%",
        y: -12,
        filter: "blur(2px)",
        transition: { duration: 0.2, ease: "easeIn" as const },
    },
};

export default function MegaMenu({ isOpen }: MegaMenuProps) {
    const defaultCategory = categories[0];

    const [activeCategoryId, setActiveCategoryId] = useState(defaultCategory.id);
    const [activeItemId, setActiveItemId] = useState(defaultCategory.items[0].id);
    const [activePreviewId, setActivePreviewId] = useState(defaultCategory.defaultPreviewId);

    const activeCategory = categories.find((c) => c.id === activeCategoryId) ?? defaultCategory;

    const handleCategoryHover = useCallback((categoryId: string) => {
        const cat = categories.find((c) => c.id === categoryId);
        if (!cat) return;
        setActiveCategoryId(categoryId);
        setActiveItemId(cat.items[0].id);
        setActivePreviewId(cat.defaultPreviewId);
    }, []);

    const handleItemHover = useCallback((item: SubItem) => {
        setActiveItemId(item.id);
        setActivePreviewId(item.previewId);
    }, []);

    if (!isOpen) return null;

    return (
        <motion.div
            id="mm-root"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{
                position: "fixed",
                top: 90,
                left: "50%",
                transformOrigin: "top center",
                width: "92vw",
                maxWidth: 1450,
                height: 650,
                background: "#ffffff",
                borderRadius: 28,
                padding: 0,
                overflow: "hidden",
                border: "1px solid rgba(0,0,0,0.06)",
                boxShadow: "0px 40px 100px rgba(0,0,0,0.12)",
                zIndex: 999,
                display: "flex",
                alignItems: "stretch",
            }}
        >
            {/* Subtle top edge highlight */}
            <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px z-10"
                style={{
                    background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)",
                }}
            />

            {/* ── Left panel: Layer 1 + Layer 2 side by side ── */}
            <div
                id="mm-left-panel"
                style={{
                    display: "flex",
                    width: "55%",
                    height: "100%",
                    flexShrink: 0,
                }}
            >
                {/* Layer 1 */}
                <div id="mm-layer1" style={{ flex: "0 0 45%", height: "100%", overflow: "hidden" }}>
                    <Layer1Sidebar
                        categories={categories}
                        activeCategoryId={activeCategoryId}
                        onHover={handleCategoryHover}
                    />
                </div>

                {/* Layer 2 */}
                <div id="mm-layer2" style={{ flex: "0 0 55%", height: "100%", overflow: "hidden" }}>
                    <Layer2Subcategories
                        category={activeCategory}
                        activeItemId={activeItemId}
                        onHover={handleItemHover}
                    />
                </div>
            </div>

            {/* ── Preview panel: Layer 3 ── */}
            <div
                id="mm-preview-panel"
                style={{
                    width: "45%",
                    height: "100%",
                    flexShrink: 0,
                    position: "relative",
                    overflow: "hidden",
                    background: "#071936",
                }}
            >
                <div id="mm-layer3" style={{ width: "100%", height: "100%" }}>
                    <Layer3Preview activePreviewId={activePreviewId} />
                </div>
            </div>
        </motion.div>
    );
}
