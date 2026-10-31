import { createPortal } from "react-dom";

import { useEscapeKey } from "../../hooks/useEscapeKey";

import { LightboxOverlayProps } from "../../types/controls";

// Shared backdrop for every lightbox. Rendered in document.body so no ancestor
// (e.g. a bottom sheet with overflow & rounded corners) can clip or restack it
function LightboxOverlay({ onClose, contentClassName, children }: LightboxOverlayProps) {
    useEscapeKey(onClose);

    return createPortal(
        <div className="image-overlay" onClick={onClose}>
            <div className={contentClassName} onClick={(e) => e.stopPropagation()}>
                {children}
            </div>
        </div>,
        document.body
    );
}

export default LightboxOverlay;
