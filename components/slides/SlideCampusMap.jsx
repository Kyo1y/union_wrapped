"use client";

import { stats } from "@/lib/stats";
import { base, serif, sans, Au } from "@/lib/slideStyles";

export default function SlideCampusMap({ active }) {
    const buildingData = Object.entries(stats.buildingCounts)
        .map(([k, v]) => ({
            code: k,
            label: stats.buildingLabels[k] || k,
            emoji: stats.buildingEmojis[k] || "🏢",
            count: v,
        }))
        .sort((a, b) => b.count - a.count);
    const max = buildingData[0].count;
    const palette = [
        "#c8a96e",
        "#50dc82",
        "#7eb8ff",
        "#ff9ec8",
        "#ffd060",
        "#c0a0ff",
        "#ff8c6b",
    ];

    return (
        <div
            style={{
                ...base,
                background: "linear-gradient(145deg, #0d0820 0%, #160d30 100%)",
                justifyContent: "flex-start",
                paddingTop: "5rem",
                gap: 0,
            }}
        >
            <div
                style={{
                    ...serif,
                    fontSize: "clamp(1.6rem,4vw,2.4rem)",
                    fontWeight: 700,
                    color: "#fff",
                    ...Au(0.1),
                    marginBottom: "0.2rem",
                }}
            >
                Campus Map
            </div>
            <div
                style={{
                    ...sans,
                    fontSize: "0.75rem",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "rgba(160,140,220,0.6)",
                    marginBottom: "1.8rem",
                    ...Au(0.2),
                }}
            >
                Where you spent your time
            </div>
            <div style={{ width: "100%", maxWidth: "560px" }}>
                {buildingData.map((b, i) => (
                    <div
                        key={b.code}
                        style={{
                            marginBottom: "0.8rem",
                            animation: `fadeUp 0.6s ${0.25 + i * 0.1}s ease forwards`,
                            opacity: 0,
                        }}
                    >
                        <div
                            style={{
                                ...sans,
                                fontSize: "1.5rem",
                                color: "rgba(255,255,255,0.5)",
                                textAlign: "left",
                                marginBottom: "4px",
                                display: "flex",
                                justifyContent: "space-between",
                            }}
                        >
                            <span>
                                {b.emoji} {b.label}
                            </span>
                            <span
                                style={{ color: palette[i % palette.length], fontWeight: 700 }}
                            >
                                {b.count}×
                            </span>
                        </div>
                        <div
                            style={{
                                height: "26px",
                                background: "rgba(255,255,255,0.06)",
                                borderRadius: "3px",
                                overflow: "hidden",
                            }}
                        >
                            <div
                                style={{
                                    height: "100%",
                                    width: active ? `${(b.count / max) * 100}%` : "0%",
                                    background: palette[i % palette.length],
                                    borderRadius: "3px",
                                    transition: `width 1s ${0.35 + i * 0.1}s cubic-bezier(0.4,0,0.2,1)`,
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
