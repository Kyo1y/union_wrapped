"use client";

import { stats } from "@/lib/stats";
import { studentData } from "@/lib/data";
import { base, serif, sans, Au } from "@/lib/slideStyles";
import { useCountUp } from "@/hooks/useCountUp";

export default function SlideDiningSpend({ active }) {
    const count = useCountUp(Math.round(stats.diningSpend), 1100, active);

    const topSpots = Object.entries(
        studentData.diningTransactions.reduce((a, t) => {
            a[t.location] = (a[t.location] || 0) + 1;
            return a;
        }, {})
    )
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4);

    return (
        <div
            style={{
                ...base,
                background: "linear-gradient(145deg, #150010 0%, #250520 100%)",
            }}
        >
            <div
                style={{
                    ...sans,
                    fontSize: "0.75rem",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: "rgba(255,150,190,0.5)",
                    ...Au(0.1),
                }}
            >
                Dining points spent
            </div>
            <div
                style={{
                    ...serif,
                    fontSize: "clamp(5.5rem,16vw,11rem)",
                    fontWeight: 700,
                    color: "#ff80b4",
                    lineHeight: 0.9,
                    textShadow: "0 0 60px rgba(255,128,180,0.25)",
                    ...Au(0.3),
                }}
            >
                {count}
            </div>
            <div
                style={{
                    ...sans,
                    fontSize: "clamp(1rem,2.3vw,1.2rem)",
                    color: "rgba(255,255,255,0.7)",
                    ...Au(0.6),
                }}
            >
                across{" "}
                <strong style={{ color: "#ff80b4" }}>{stats.uniqueDining}</strong>{" "}
                different spots on campus
            </div>
            <div
                style={{
                    display: "flex",
                    gap: "0.5rem",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    marginTop: "1.5rem",
                    ...Au(0.9),
                }}
            >
                {topSpots.map(([loc, cnt]) => (
                    <div
                        key={loc}
                        style={{
                            background: "rgba(255,128,180,0.1)",
                            border: "1px solid rgba(255,128,180,0.25)",
                            borderRadius: "100px",
                            padding: "0.3rem 0.9rem",
                            ...sans,
                            fontSize: "0.72rem",
                            color: "rgba(255,180,210,0.85)",
                        }}
                    >
                        🍴 {loc} · {cnt}×
                    </div>
                ))}
            </div>
        </div>
    );
}
