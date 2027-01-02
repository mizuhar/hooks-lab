import { useState, useCallback } from "react";

export default function useCopyToClipboard(resetDelay = 2000) {
  const [isCopied, setIsCopied] = useState(false);

  const copy = useCallback(
    async (text) => {
      try {
        // 1. Вграденият браузърен API за копиране в клипборда
        await navigator.clipboard.writeText(text);
        
        setIsCopied(true);

        // 2. След resetDelay милисекунди връщаме състоянието обратно
        setTimeout(() => {
          setIsCopied(false);
        }, resetDelay);
      } catch (error) {
        console.error("Неуспешно копиране:", error);
        setIsCopied(false);
      }
    },
    [resetDelay],
  );

  // 3. Връщаме състоянието и функцията като масив
  return [isCopied, copy];
}
