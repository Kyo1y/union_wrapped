"use client";

import { stats } from "@/lib/stats";
import { base, serif, sans, Au } from "@/lib/slideStyles";

export default function SlideFinale({ active }) {
    const shimmerStyle = {
        background:
            "linear-gradient(90deg, #c8a96e, #f0d898, #50dc82, #7eb8ff, #c8a96e)",
        backgroundSize: "200% auto",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        animation: active ? "shimmer 3s 0.5s linear infinite" : "none",
    };

    return (
        <div
            style={{
                ...base,
                background:
                    "radial-gradient(ellipse at 50% 20%, #762334 0%, #050510 50%, #071510 100%)",
            }}
        >
            {active &&
                Array.from({ length: 35 }).map((_, i) => (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            top: 0,
                            left: `${Math.random() * 100}%`,
                            width: "8px",
                            height: "8px",
                            background: [
                                "#c8a96e",
                                "#50dc82",
                                "#7eb8ff",
                                "#ff80b4",
                                "#ffd060",
                            ][i % 5],
                            borderRadius: i % 2 ? "50%" : "2px",
                            animation: `confettiFall ${2 + Math.random() * 3}s ${Math.random() * 2}s linear infinite`,
                            opacity: 0.8,
                        }}
                    />
                ))}

            <div style={{ position: "relative", zIndex: 1 }}>
                <div
                    style={{
                        fontSize: "4rem",
                        display: "block",
                        animation: active
                            ? `scaleIn 0.6s 0.2s cubic-bezier(0.34,1.56,0.64,1) forwards`
                            : "none",
                        opacity: 0,
                    }}
                >
                    👑
                </div>
                <div
                    style={{
                        ...serif,
                        fontSize: "clamp(2.5rem,7vw,5rem)",
                        fontWeight: 700,
                        lineHeight: 1.05,
                        marginTop: "0.5rem",
                        background:
                            "linear-gradient(90deg, #c8a96e, #f0d898, #50dc82, #7eb8ff, #c8a96e)",
                        backgroundSize: "200% auto",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        opacity: 0,
                        animation: active
                            ? "fadeUp 0.7s 0.4s ease forwards, shimmer 3s 0.5s linear infinite"
                            : "fadeUp 0.7s 0.4s ease forwards",
                    }}
                >
                    Congratulations,
                    <br />
                    {stats.student.name.split(" ")[0]}.
                </div>
                <div
                    style={{
                        ...sans,
                        fontSize: "clamp(0.8rem,2vw,1rem)",
                        color: "rgba(255,255,255,0.35)",
                        letterSpacing: "0.12em",
                        marginTop: "0.6rem",
                        ...Au(0.7),
                    }}
                >
                    {stats.student.major} · Class of {stats.student.gradYear}
                </div>
                <div
                    style={{
                        display: "flex",
                        gap: "2.5rem",
                        justifyContent: "center",
                        marginTop: "2.5rem",
                        ...Au(1.0),
                    }}
                >
                    {[
                        ["🚪", stats.totalSwipes, "Doors opened"],
                        ["🏛️", stats.uniqueBuildings, "Buildings"],
                        ["🍽️", Math.round(stats.diningSpend), "Points spent"],
                    ].map(([e, n, l]) => (
                        <div
                            key={l}
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                gap: "4px",
                            }}
                        >
                            <span style={{ fontSize: "1.5rem" }}>{e}</span>
                            <span
                                style={{
                                    ...serif,
                                    fontSize: "2rem",
                                    fontWeight: 700,
                                    color: "#c8a96e",
                                }}
                            >
                                {n}
                            </span>
                            <span
                                style={{
                                    ...sans,
                                    fontSize: "0.65rem",
                                    color: "rgba(255,255,255,0.3)",
                                    letterSpacing: "0.1em",
                                    textTransform: "uppercase",
                                }}
                            >
                                {l}
                            </span>
                        </div>
                    ))}
                </div>
                <div
                    style={{
                        ...sans,
                        fontSize: "0.7rem",
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                        color: "white",
                        marginTop: "2.5rem",
                        ...Au(1.3),
                    }}
                >
                    Union College · {stats.student.gradYear}
                </div>
            </div>
        </div>
    );
}
