import { useEffect } from "react";



export default function useShortcut(key, callback) {
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === key) {
                callback();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        }
    }, [key, callback]);
}