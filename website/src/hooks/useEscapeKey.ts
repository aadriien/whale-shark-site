import { useEffect, useRef } from "react";

const escapeStack: symbol[] = [];

export function useEscapeKey(onEscape: () => void, enabled: boolean = true) {
    const onEscapeRef = useRef(onEscape);

    useEffect(() => {
        onEscapeRef.current = onEscape;
    });

    useEffect(() => {
        if (!enabled) return;

        const id = Symbol();
        escapeStack.push(id);

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape" && escapeStack[escapeStack.length - 1] === id) {
                onEscapeRef.current();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            escapeStack.splice(escapeStack.indexOf(id), 1);
        };
    }, [enabled]);
}
