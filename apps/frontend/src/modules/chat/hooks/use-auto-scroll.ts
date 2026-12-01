"use client";

import { useEffect, useRef } from "react";

export function useAutoScroll<T extends HTMLElement>(trigger: unknown) {
  const anchorRef = useRef<T>(null);
  const previousTriggerRef = useRef(trigger);

  useEffect(() => {
    const behavior = previousTriggerRef.current === trigger ? "auto" : "smooth";
    previousTriggerRef.current = trigger;

    anchorRef.current?.scrollIntoView({ behavior, block: "end" });
  }, [trigger]);

  return anchorRef;
}
