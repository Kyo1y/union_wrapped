"use client";

import { stats } from "@/lib/stats";
import { base, serif, sans, Au } from "@/lib/slideStyles";
import { useCountUp } from "@/hooks/useCountUp";

export default function SlideNightOwl({ active }) {
    const count = useCountUp(stats.lateNightSwipes, 900, active);

    return (
        <div
            style={{
                ...base,
                background:
                    "radial-gradient(ellipse at 50% 30%, #0a0830 0%, #030310 70%)",
            }}
        >
            <div
                style={{
                    fontSize: "4.5rem",
                    display: "block",
                    animation: active
                        ? `floatY 4s ease infinite, fadeUp 0.6s 0.1s ease forwards`
                        : "none",
                    opacity: 0,
                }}
            >
                🌙
            </div>
            <div
                style={{
                    ...sans,
                    fontSize: "0.75rem",
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    color: "rgba(160,140,255,0.5)",
                    marginTop: "0.5rem",
                    ...Au(0.25),
                }}
            >
                Night owl mode
            </div>
            <div
                style={{
                    ...serif,
                    fontSize: "clamp(6rem,17vw,12rem)",
                    fontWeight: 700,
                    color: "#9080ff",
                    lineHeight: 0.9,
                    textShadow: "0 0 60px rgba(144,128,255,0.3)",
                    ...Au(0.45),
                }}
            >
                {count}
            </div>
            <div
                style={{
                    ...sans,
                    fontSize: "clamp(1rem,2.5vw,1.3rem)",
                    color: "rgba(255,255,255,0.75)",
                    ...Au(0.75),
                }}
            >
                late-night swipes after 6 PM
            </div>
            <div
                style={{
                    ...sans,
                    fontSize: "0.8rem",
                    color: "rgba(144,128,255,0.4)",
                    marginTop: "0.6rem",
                    ...Au(1.0),
                }}
            >
                The best ideas happen after sunset.
            </div>
        </div>
    );
}
