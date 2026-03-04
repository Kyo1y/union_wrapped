"use client";

import { stats } from "@/lib/stats";
import { base, serif, sans, Au } from "@/lib/slideStyles";
import { useCountUp } from "@/hooks/useCountUp";

export default function SlideTotalSwipes({ active }) {
    const count = useCountUp(stats.totalSwipes, 1200, active);

    return (
        <div
            style={{
                ...base,
                background: "linear-gradient(145deg, #071a0f 0%, #0b2b1a 100%)",
                padding: "2rem",
            }}
        >
            <div
                style={{
                    ...sans,
                    fontSize: "0.8rem",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: "rgba(80,220,130,0.6)",
                    ...Au(0.1),
                }}
            >
                This semester
            </div>
            <div
                style={{
                    ...serif,
                    fontSize: "clamp(7rem,20vw,14rem)",
                    fontWeight: 700,
                    color: "#50dc82",
                    lineHeight: 0.9,
                    marginTop: "0.1rem",
                    textShadow: "0 0 80px rgba(80,220,130,0.25)",
                    ...Au(0.3),
                    paddingBottom: "5rem",
                }}
            >
                {count}
            </div>
            <div
                style={{
                    ...sans,
                    fontSize: "clamp(1.1rem,2.5vw,1.5rem)",
                    color: "rgba(255,255,255,0.85)",
                    marginTop: "0.55rem",
                    ...Au(0.6),
                }}
            >
                times your card unlocked a door
            </div>
            <div
                style={{
                    ...sans,
                    fontSize: "0.85rem",
                    color: "rgba(80,220,130,0.4)",
                    marginTop: "0.75rem",
                    ...Au(0.9),
                }}
            >
                across {stats.uniqueBuildings} different buildings
            </div>
        </div>
    );
}
