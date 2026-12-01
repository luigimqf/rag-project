"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const RESET_DELAY_IN_MS = 2000;

export function useCopyToClipboard() {
  const [isCopied, setIsCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setIsCopied(false), RESET_DELAY_IN_MS);
      return true;
    } catch {
      return false;
    }
  }, []);

  return { isCopied, copy };
}
