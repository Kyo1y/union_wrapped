"use client";

import { stats } from "@/lib/stats";
import { base, serif, sans, Au } from "@/lib/slideStyles";

export default function SlideTopBuilding({ active }) {
    return (
        <div
            style={{
                ...base,
                background: "linear-gradient(145deg, #1a0c00 0%, #2a1500 100%)",
            }}
        >
            <div
                style={{
                    ...sans,
                    fontSize: "0.75rem",
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    color: "rgba(200,160,80,0.5)",
                    ...Au(0.1),
                }}
            >
                Your #1 building
            </div>
            <div
                style={{
                    fontSize: "5.5rem",
                    marginTop: "0.75rem",
                    display: "block",
                    animation: active
                        ? `floatY 3s 0.5s ease infinite, fadeUp 0.6s 0.3s ease forwards`
                        : "none",
                    opacity: 0,
                }}
            >
                {stats.topBuilding.emoji}
            </div>
            <div
                style={{
                    ...serif,
                    fontSize: "clamp(2rem,5.5vw,3.5rem)",
                    fontWeight: 700,
                    color: "#c8a96e",
                    lineHeight: 1.1,
                    maxWidth: "560px",
                    ...Au(0.5),
                }}
            >
                {stats.topBuilding.label}
            </div>
            <div
                style={{
                    ...sans,
                    fontSize: "clamp(1rem,2.5vw,1.25rem)",
                    color: "rgba(255,255,255,0.7)",
                    marginTop: "1rem",
                    maxWidth: "420px",
                    lineHeight: 1.5,
                    ...Au(0.8),
                }}
            >
                You swiped in{" "}
                <strong style={{ color: "#c8a96e" }}>
                    {stats.topBuilding.count} times
                </strong>{" "}
                — more than any other building on campus.
            </div>
            <div
                style={{
                    ...sans,
                    fontSize: "0.8rem",
                    fontStyle: "italic",
                    color: "rgba(200,160,80,0.35)",
                    marginTop: "1.5rem",
                    ...Au(1.1),
                }}
            >
                The studio doesn&apos;t close for the dedicated.
            </div>
        </div>
    );
}
