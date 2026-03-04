"use client";

import { useState, useEffect } from "react";

/**
 * Animates a number counting up from 0 to `target` over `duration` ms.
 * Only runs when `active` is true; resets to 0 when inactive.
 */
export function useCountUp(target, duration, active) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!active) return;
        let c = 0;
        const step = target / (duration / 16);
        const t = setInterval(() => {
            c += step;
            if (c >= target) {
                setCount(target);
                clearInterval(t);
            } else {
                setCount(Math.floor(c));
            }
        }, 16);
        return () => clearInterval(t);
    }, [target, duration, active]);

    return count;
}
