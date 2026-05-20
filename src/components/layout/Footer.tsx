/**
 * layout/Footer.tsx
 * -----------------
 * Site-wide footer — minimal stub.
 * Renders a <footer> element so ConversionStrip can observe it.
 */

export default function Footer() {
    return (
        <footer
            style={{
                background: "#040e1f",
                borderTop: "1px solid rgba(255,255,255,0.06)",
                padding: "48px 32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 16,
                maxWidth: "100%",
            }}
        >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                    width: 28, height: 28, borderRadius: 7,
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path d="M3 13L8 3L13 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M5 9.5H11" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>Agency</span>
            </div>

            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.25)", margin: 0 }}>
                © {new Date().getFullYear()} Agency. All rights reserved.
            </p>
        </footer>
    );
}
