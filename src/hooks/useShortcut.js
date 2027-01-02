import { useEffect } from "react";



export default function useShortcut(key, callback) {
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === key) {
                callback();
            }
        };

        const controller = new AbortController();

        window.addEventListener("keydown", handleKeyDown,{signal: controller.signal} );

        return () => {
            controller.abort();
        }
    }, [key, callback]);
}