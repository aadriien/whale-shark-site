import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { getPageSlug, pageMap } from "./LogbookContent";
import { markVisited } from "../../utils/VisitedUtils";

export default function VisitTracker() {
    const { pathname } = useLocation();

    useEffect(() => {
        const slug = getPageSlug(pathname);
        if (pageMap[slug]) markVisited(slug);
    }, [pathname]);

    return null;
}
