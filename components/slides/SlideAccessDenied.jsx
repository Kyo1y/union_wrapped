"use client";

import { stats } from "@/lib/stats";
import { base, serif, sans, Au } from "@/lib/slideStyles";

export default function SlideAccessDenied({ active }) {
    return (
        <div
            style={{
                ...base,
                background: "linear-gradient(145deg, #0f0005 0%, #200010 100%)",
            }}
        >
            <div
                style={{
                    ...sans,
                    fontSize: "0.7rem",
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    color: "rgba(255,80,100,0.5)",
                    ...Au(0.1),
                }}
            >
                🚨 Access denied
            </div>
            <div
                style={{
                    fontSize: "5rem",
                    display: "block",
                    marginTop: "0.75rem",
                    animation: active
                        ? `scaleIn 0.5s 0.4s ease forwards, fadeIn 0.1s 0.4s ease forwards`
                        : "none",
                    opacity: 0,
                }}
            >
                🔒
            </div>
            <div
                style={{
                    ...serif,
                    fontSize: "clamp(1.6rem,4vw,2.5rem)",
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.9)",
                    marginTop: "0.75rem",
                    lineHeight: 1.2,
                    ...Au(0.6),
                }}
            >
                You tried to sneak into...
            </div>
            <div
                style={{
                    ...sans,
                    fontSize: "clamp(1rem,3vw,1.5rem)",
                    color: "#ff6070",
                    fontWeight: 700,
                    marginTop: "0.6rem",
                    maxWidth: "480px",
                    lineHeight: 1.3,
                    ...Au(0.9),
                }}
            >
                {stats.deniedEntry?.location}
            </div>
            <div
                style={{
                    ...sans,
                    fontSize: "0.8rem",
                    color: "rgba(255,255,255,0.2)",
                    marginTop: "1.5rem",
                    fontStyle: "italic",
                    ...Au(1.2),
                }}
            >
                We won&apos;t tell anyone. But the logs will.
            </div>
        </div>
    );
}
