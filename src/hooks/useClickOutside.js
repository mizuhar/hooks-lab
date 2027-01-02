import { useEffect } from "react";

export default function useClickOutside(ref, callback) {
  useEffect(() => {
    const controller = new AbortController();
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        callback(event);
      }
    }

    document.addEventListener("mousedown", handleClickOutside, {
      signal: controller.signal,
    });
    document.addEventListener("touchstart", handleClickOutside, {
      signal: controller.signal,
    });
    return () => {
      controller.abort();
    };
  }, [ref, callback]);
}
