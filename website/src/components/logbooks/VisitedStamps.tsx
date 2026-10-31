import React from "react";
import { useMemo } from "react";
import { Link } from "react-router-dom";

import { pageMap } from "./LogbookContent";
import { clearVisited } from "../../utils/VisitedUtils";
import { buildClearAllConfirm } from "../../utils/ConfirmUtils";
import { useVisitedPages } from "../../hooks/useVisitedPages";
import { useConfirmModal } from "../../hooks/useConfirmModal";

type BlobStyle = {
    hue: number;
    borderRadius: string;
};

function randomRange(min: number, max: number) {
    return Math.floor(Math.random() * (max - min)) + min;
}

function blobBorderRadius(min: number, max: number) {
    return `
        ${randomRange(min, max)}%
        ${randomRange(min, max)}%
        ${randomRange(min, max)}%
        ${randomRange(min, max)}% /
        ${randomRange(min, max)}%
        ${randomRange(min, max)}%
        ${randomRange(min, max)}%
        ${randomRange(min, max)}%
    `;
}

function VisitedStamps() {
    const visited = useVisitedPages();

    const { requestConfirm, confirmModal } = useConfirmModal();

    const clearStamps = () => requestConfirm(buildClearAllConfirm("visited stamps", clearVisited));

    // Precompute random blob styles once
    const blobStyles = useMemo<BlobStyle[]>(
        () =>
            Object.keys(pageMap).map(() => ({
                hue: Math.floor(Math.random() * 360),
                borderRadius: blobBorderRadius(30, 70),
            })),
        []
    );

    return (
        <div className="logbook-section visited-stamps">
            <div className="visited-saved-header">
                <h3>Visited Stamps</h3>
                <button onClick={clearStamps} className="btn btn-sm btn-secondary">
                    Clear All
                </button>
            </div>

            <div className="stamp-grid">
                {Object.entries(pageMap).map(([slug, { label, path }], idx) => {
                    const isStamped = visited.has(slug);
                    const { hue, borderRadius } = blobStyles[idx];

                    const stampContent = (
                        <>
                            <div
                                className="stamp-blob"
                                style={
                                    {
                                        "--hue": String(hue),
                                        borderRadius,
                                    } as React.CSSProperties
                                }
                            />
                            <span className="stamp-label">{label}</span>
                            {isStamped && (
                                <span
                                    className="stamp-insignia"
                                    aria-label="Visited mark"
                                    role="img"
                                >
                                    ✔️
                                </span>
                            )}
                        </>
                    );

                    return (
                        <div key={slug} className={`stamp ${isStamped ? "stamped" : ""}`}>
                            {/* Allow users to revisit stamped pages */}
                            {isStamped ? (
                                <Link
                                    to={path}
                                    className="stamp-link"
                                    tabIndex={0}
                                    aria-label={`Go to ${label} page`}
                                >
                                    {stampContent}
                                </Link>
                            ) : (
                                stampContent
                            )}
                        </div>
                    );
                })}
            </div>

            {confirmModal}
        </div>
    );
}

export default VisitedStamps;
