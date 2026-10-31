import { VisitedPageSlugs } from "../types/logbooks";

const STORAGE_KEY = "visitedPages";

export function getVisited(): VisitedPageSlugs {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
        return new Set();
    }
}

export function markVisited(slug: string) {
    const visited = getVisited();
    if (visited.has(slug)) return;

    visited.add(slug);

    // Save updated set to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...visited]));
    window.dispatchEvent(new CustomEvent("visitedChanged"));
}

// Allow user to reset stamps
export function clearVisited() {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent("visitedChanged"));
}
