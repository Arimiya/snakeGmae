"use client";

import { useEffect } from "react";

export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const { body, documentElement } = document;
    const prevOverflow = body.style.overflow;
    const prevTouchAction = body.style.touchAction;
    const prevOverscroll = body.style.overscrollBehavior;

    body.style.overflow = "hidden";
    body.style.touchAction = "none";
    body.style.overscrollBehavior = "none";
    documentElement.style.overscrollBehavior = "none";

    return () => {
      body.style.overflow = prevOverflow;
      body.style.touchAction = prevTouchAction;
      body.style.overscrollBehavior = prevOverscroll;
      documentElement.style.overscrollBehavior = "";
    };
  }, [locked]);
}
