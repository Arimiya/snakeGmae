"use client";

import { useCallback, useEffect, type RefObject } from "react";
import { KEY_MAP } from "@/game/utils/constants";
import { useGameStore } from "@/store/gameStore";
import type { Direction } from "@/types/game";

const SWIPE_THRESHOLD = 28;

function vibrateTap() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(8);
  }
}

export function useInput(canvasRef?: RefObject<HTMLCanvasElement | null>) {
  const setDirection = useGameStore((s) => s.setDirection);
  const pauseGame = useGameStore((s) => s.pauseGame);
  const resumeGame = useGameStore((s) => s.resumeGame);
  const status = useGameStore((s) => s.status);

  const handleDirection = useCallback(
    (dir: Direction) => {
      if (useGameStore.getState().status !== "playing") return;
      setDirection(dir);
      vibrateTap();
    },
    [setDirection]
  );

  useEffect(() => {
    const canvas = canvasRef?.current;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchId: number | null = null;

    const onTouchStart = (e: TouchEvent) => {
      if (useGameStore.getState().status !== "playing") return;
      const t = e.touches[0];
      if (!t) return;
      touchStartX = t.clientX;
      touchStartY = t.clientY;
      touchId = t.identifier;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (useGameStore.getState().status !== "playing") return;
      const t = Array.from(e.changedTouches).find(
        (touch) => touch.identifier === touchId
      );
      if (!t) return;

      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);
      if (Math.max(absX, absY) < SWIPE_THRESHOLD) return;

      if (absX > absY) {
        handleDirection(dx > 0 ? "right" : "left");
      } else {
        handleDirection(dy > 0 ? "down" : "up");
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (useGameStore.getState().status === "playing") {
        e.preventDefault();
      }
    };

    const target = canvas ?? window;
    target.addEventListener("touchstart", onTouchStart as EventListener, {
      passive: true,
    });
    target.addEventListener("touchend", onTouchEnd as EventListener, {
      passive: true,
    });
    if (canvas) {
      canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "Escape") {
        e.preventDefault();
        if (status === "playing") pauseGame();
        else if (status === "paused") resumeGame();
        return;
      }

      const dir = KEY_MAP[e.key];
      if (dir) {
        e.preventDefault();
        handleDirection(dir);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      target.removeEventListener("touchstart", onTouchStart as EventListener);
      target.removeEventListener("touchend", onTouchEnd as EventListener);
      if (canvas) {
        canvas.removeEventListener("touchmove", onTouchMove);
      }
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [canvasRef, handleDirection, pauseGame, resumeGame, status]);

  return { handleDirection };
}
