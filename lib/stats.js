import { studentData } from "./data";

// ─────────────────────────────────────────────
// STAT CALCULATION
// ─────────────────────────────────────────────
export function computeStats(data) {
    const { doorEvents, diningTransactions, student } = data;

    const buildingLabels = {
        ARTS: "Taylor Music & Visual Arts",
        NORTH: "North College",
        "S&E": "Science & Engineering",
        LIBRARY: "Schaffer Library",
        WOLD: "Wold Science Center",
        OLIN: "Olin Center",
        NOTT: "Nott Memorial",
    };

    const buildingEmojis = {
        ARTS: "🎨",
        NORTH: "🏛️",
        "S&E": "🔬",
        LIBRARY: "📚",
        WOLD: "🧪",
        OLIN: "💼",
        NOTT: "🏰",
    };

    const buildingCounts = {};
    doorEvents
        .filter((e) => e.granted)
        .forEach((e) => {
            buildingCounts[e.building] = (buildingCounts[e.building] || 0) + 1;
        });

    const topBuilding = Object.entries(buildingCounts).sort(
        (a, b) => b[1] - a[1]
    )[0];

    const lateNightSwipes = doorEvents.filter(
        (e) => parseInt(e.time) >= 18 && e.granted
    ).length;

    const diningSpend = diningTransactions
        .filter((t) => t.tender === "POINTS")
        .reduce((s, t) => s + t.amount, 0);

    const diningCounts = {};
    diningTransactions.forEach((t) => {
        diningCounts[t.location] = (diningCounts[t.location] || 0) + 1;
    });

    const topDining = Object.entries(diningCounts).sort(
        (a, b) => b[1] - a[1]
    )[0];

    const biggestMeal = [...diningTransactions].sort(
        (a, b) => b.amount - a.amount
    )[0];

    const deniedEntry = doorEvents.find((e) => !e.granted);

    return {
        student,
        totalSwipes: doorEvents.filter((e) => e.granted).length,
        uniqueBuildings: Object.keys(buildingCounts).length,
        topBuilding: {
            code: topBuilding[0],
            count: topBuilding[1],
            label: buildingLabels[topBuilding[0]] || topBuilding[0],
            emoji: buildingEmojis[topBuilding[0]] || "🏢",
        },
        lateNightSwipes,
        diningSpend: Math.round(diningSpend * 100) / 100,
        uniqueDining: Object.keys(diningCounts).length,
        topDining: { name: topDining[0], count: topDining[1] },
        biggestMeal,
        deniedEntry,
        buildingCounts,
        buildingLabels,
        buildingEmojis,
    };
}

export const stats = computeStats(studentData);
