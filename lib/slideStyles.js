// ─────────────────────────────────────────────
// SHARED SLIDE STYLE OBJECTS
// ─────────────────────────────────────────────

export const base = {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "4rem 2rem 2rem",
    textAlign: "center",
    overflow: "hidden",
};

export const serif = { fontFamily: "'Cormorant Garamond', serif" };
export const sans = { fontFamily: "'Inter', sans-serif" };

/** Fade-up animation helper with optional delay */
export function Au(delay = 0.2, extra = {}) {
    return {
        animation: `fadeUp 0.7s ${delay}s ease forwards`,
        opacity: 0,
        ...extra,
    };
}
