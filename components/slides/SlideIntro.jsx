"use client";

import { stats } from "@/lib/stats";
import { base, serif, sans, Au } from "@/lib/slideStyles";

export default function SlideIntro({ active }) {
    return (
        <div
            style={{
                ...base,
                background:
                    "radial-gradient(ellipse at 30% 40%, #762334 0%, #050510 60%, #762334 100%)",
            }}
        >
            <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
                {Array.from({ length: 50 }).map((_, i) => (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            width: `${1 + Math.random() * 2}px`,
                            height: `${1 + Math.random() * 2}px`,
                            background: "white",
                            borderRadius: "50%",
                            animation: `pulse ${1.5 + Math.random() * 3}s ${Math.random() * 3}s ease infinite`,
                            opacity: 0.3 + Math.random() * 0.5,
                        }}
                    />
                ))}
            </div>
            <div style={{ position: "relative", zIndex: 1 }}>
                <div
                    style={{
                        fontSize: "5rem",
                        ...Au(0.1),
                        display: "block",
                        animation: `floatY 3s ease infinite, fadeUp 0.7s 0.1s ease forwards`,
                        opacity: 0,
                    }}
                >
                    <img src="/nott_emoji.png" alt="" width={85 * 1.3} height={105 * 1.3} />
                </div>
                <div
                    style={{
                        ...serif,
                        fontSize: "clamp(2.8rem,7vw,5rem)",
                        fontWeight: 700,
                        color: "#fff",
                        lineHeight: 1.05,
                        ...Au(0.3),
                    }}
                >
                    Your
                    <br />
                    <span style={{ color: "#8d2d40" }}>Union</span> Story
                </div>
                <div
                    style={{
                        ...sans,
                        fontSize: "clamp(0.75rem,1.5vw,0.9rem)",
                        letterSpacing: "0.35em",
                        textTransform: "uppercase",
                        color: "rgba(200,169,110,0.8)",
                        marginTop: "1rem",
                        ...Au(0.6),
                    }}
                >
                    Class of {stats.student.gradYear} · Wrapped
                </div>
                <div
                    style={{
                        ...serif,
                        fontSize: "clamp(1.4rem,3.5vw,2rem)",
                        color: "#c8a96e",
                        marginTop: "0.75rem",
                        fontWeight: 600,
                        ...Au(0.9),
                    }}
                >
                    {stats.student.name}
                </div>
            </div>
            <div
                style={{
                    position: "absolute",
                    bottom: "2rem",
                    ...sans,
                    fontSize: "0.7rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.25)",
                    animation: active ? "pulse 2s 1.5s ease infinite" : "none",
                }}
            >
                Tap to continue
            </div>
        </div>
    );
}
