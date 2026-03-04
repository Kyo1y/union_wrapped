"use client";

import { stats } from "@/lib/stats";
import { base, serif, sans, Au } from "@/lib/slideStyles";

export default function SlideBiggestMeal({ active }) {
    return (
        <div
            style={{
                ...base,
                background: "linear-gradient(145deg, #0e0a00 0%, #1c1200 100%)",
            }}
        >
            <div
                style={{
                    ...sans,
                    fontSize: "0.75rem",
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    color: "rgba(255,200,60,0.5)",
                    ...Au(0.1),
                }}
            >
                Your biggest meal
            </div>
            <div
                style={{
                    fontSize: "5rem",
                    display: "block",
                    marginTop: "0.75rem",
                    animation: active
                        ? `scaleIn 0.5s 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards`
                        : "none",
                    opacity: 0,
                }}
            >
                🍽️
            </div>
            <div
                style={{
                    ...serif,
                    fontSize: "clamp(1.8rem,5vw,3rem)",
                    fontWeight: 700,
                    color: "#ffd060",
                    lineHeight: 1.1,
                    marginTop: "0.5rem",
                    ...Au(0.55),
                }}
            >
                {stats.biggestMeal.location}
            </div>
            <div
                style={{
                    ...sans,
                    fontSize: "clamp(1rem,2.5vw,1.3rem)",
                    color: "rgba(255,255,255,0.7)",
                    marginTop: "0.75rem",
                    ...Au(0.8),
                }}
            >
                <strong style={{ color: "#ffd060" }}>
                    {stats.biggestMeal.amount} points
                </strong>{" "}
                in one sitting
            </div>
            <div
                style={{
                    ...sans,
                    fontSize: "0.75rem",
                    color: "rgba(255,200,60,0.3)",
                    marginTop: "0.5rem",
                    ...Au(1.0),
                }}
            >
                {stats.biggestMeal.date} at {stats.biggestMeal.time}
            </div>
        </div>
    );
}
