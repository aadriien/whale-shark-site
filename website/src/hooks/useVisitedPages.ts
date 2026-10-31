import { useState, useEffect } from "react";

import { getVisited } from "../utils/VisitedUtils";

import { VisitedPageSlugs } from "../types/logbooks";

export function useVisitedPages(): VisitedPageSlugs {
    const [visited, setVisited] = useState<VisitedPageSlugs>(getVisited);

    useEffect(() => {
        const handleChange = () => setVisited(getVisited());

        window.addEventListener("visitedChanged", handleChange);
        window.addEventListener("storage", handleChange);

        return () => {
            window.removeEventListener("visitedChanged", handleChange);
            window.removeEventListener("storage", handleChange);
        };
    }, []);

    return visited;
}
