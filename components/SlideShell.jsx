"use client";

import { useState, useEffect, useCallback, useRef } from "react";

import SlideIntro from "./slides/SlideIntro";
import SlideTotalSwipes from "./slides/SlideTotalSwipes";
import SlideCampusMap from "./slides/SlideCampusMap";
import SlideTopBuilding from "./slides/SlideTopBuilding";
import SlideNightOwl from "./slides/SlideNightOwl";
import SlideAccessDenied from "./slides/SlideAccessDenied";
import SlideDiningSpend from "./slides/SlideDiningSpend";
import SlideBiggestMeal from "./slides/SlideBiggestMeal";
import SlideFinale from "./slides/SlideFinale";

const SLIDES = [
    SlideIntro,
    SlideTotalSwipes,
    SlideCampusMap,
    SlideTopBuilding,
    SlideNightOwl,
    SlideAccessDenied,
    SlideDiningSpend,
    SlideBiggestMeal,
    SlideFinale,
];

export default function SlideShell() {
    const [cur, setCur] = useState(0);
    const [dir, setDir] = useState("next");
    const [visible, setVisible] = useState(true);

    // Track the destination slide even while a transition is in flight
    const pendingRef = useRef(0);
    const timerRef = useRef(null);

    const go = useCallback((next) => {
        if (next < 0 || next >= SLIDES.length) return;
        // Cancel any in-flight transition so clicks can be chained
        if (timerRef.current) clearTimeout(timerRef.current);
        setDir(next > pendingRef.current ? "next" : "prev");
        pendingRef.current = next;
        setVisible(false);
        timerRef.current = setTimeout(() => {
            setCur(next);
            setVisible(true);
            timerRef.current = null;
        }, 160);
    }, []);

    useEffect(() => {
        const h = (e) => {
            if (e.key === "ArrowRight" || e.key === " ") go(pendingRef.current + 1);
            if (e.key === "ArrowLeft") go(pendingRef.current - 1);
        };
        window.addEventListener("keydown", h);
        return () => window.removeEventListener("keydown", h);
    }, [go]);

    const Comp = SLIDES[cur];
    const entryAnim = visible
        ? dir === "next"
            ? "slideInR 0.22s ease forwards"
            : "slideInL 0.22s ease forwards"
        : "fadeOut 0.12s ease forwards";

    return (
        <div
            onClick={(e) => {
                const x = e.clientX / window.innerWidth;
                go(x > 0.25 ? pendingRef.current + 1 : pendingRef.current - 1);
            }}
            style={{
                width: "100vw",
                height: "100vh",
                overflow: "hidden",
                position: "relative",
                cursor: "pointer",
                userSelect: "none",
            }}
        >
            {/* Progress bar */}
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 200,
                    display: "flex",
                    gap: 3,
                    padding: "10px 14px",
                }}
            >
                {SLIDES.map((_, i) => (
                    <div
                        key={i}
                        style={{
                            flex: 1,
                            height: "2.5px",
                            borderRadius: "2px",
                            background:
                                i <= cur
                                    ? "rgba(255,255,255,0.7)"
                                    : "rgba(255,255,255,0.18)",
                            transition: "background 0.3s",
                        }}
                    />
                ))}
            </div>

            {/* Active slide */}
            <div
                key={cur}
                style={{ position: "absolute", inset: 0, animation: entryAnim }}
            >
                <Comp active={visible} />
            </div>

            {/* Arrow hints */}
            {cur > 0 && (
                <div
                    style={{
                        position: "absolute",
                        left: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "rgba(255,255,255,0.2)",
                        fontSize: "2rem",
                        zIndex: 100,
                        pointerEvents: "none",
                    }}
                >
                    ‹
                </div>
            )}
            {cur < SLIDES.length - 1 && (
                <div
                    style={{
                        position: "absolute",
                        right: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "rgba(255,255,255,0.2)",
                        fontSize: "2rem",
                        zIndex: 100,
                        pointerEvents: "none",
                    }}
                >
                    ›
                </div>
            )}

            {/* Slide counter */}
            <div
                style={{
                    position: "absolute",
                    bottom: 12,
                    right: 14,
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.65rem",
                    letterSpacing: "0.1em",
                    color: "rgba(255,255,255,0.18)",
                    zIndex: 100,
                }}
            >
                {cur + 1} / {SLIDES.length}
            </div>
        </div>
    );
}
