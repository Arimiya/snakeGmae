"use client";

import { useEffect, useRef } from "react";
import {
  createEatParticles,
  renderGame,
  updateParticles,
  type Particle,
} from "@/game/engine/renderer";
import { SURVIVAL_SPEED_INTERVAL_MS } from "@/game/utils/constants";
import { getCurrentTickMs, useGameStore } from "@/store/gameStore";
import { useSettingsStore } from "@/store/settingsStore";
import { playSound } from "@/services/audio";

export function useGameLoop(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  const particlesRef = useRef<Particle[]>([]);
  const lastTickRef = useRef(0);
  const accumulatorRef = useRef(0);
  const gameStartRef = useRef(0);
  const canvasSizeRef = useRef(0);

  const status = useGameStore((s) => s.status);
  const sessionId = useGameStore((s) => s.sessionId);

  useEffect(() => {
    particlesRef.current = [];
    lastTickRef.current = 0;
    accumulatorRef.current = 0;
    gameStartRef.current = performance.now();
  }, [sessionId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const measure = () => {
      const rect = canvas.getBoundingClientRect();
      const side = Math.min(rect.width, rect.height);
      canvasSizeRef.current = side > 0 ? side : 320;
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(canvas);

    const loop = (now: number) => {
      const canvasEl = canvasRef.current;
      if (!canvasEl) {
        requestAnimationFrame(loop);
        return;
      }

      const snapshot = useGameStore.getState().snapshot;
      const currentStatus = useGameStore.getState().status;
      const theme = useSettingsStore.getState().getThemeColors();

      if (snapshot) {
        const ctx = canvasEl.getContext("2d");
        const size = canvasSizeRef.current;

        if (ctx && size > 0) {
          const dpr = window.devicePixelRatio || 1;
          const px = Math.floor(size * dpr);

          if (canvasEl.width !== px) {
            canvasEl.width = px;
            canvasEl.height = px;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          }

          particlesRef.current = updateParticles(
            particlesRef.current,
            1 / 60
          );

          renderGame(ctx, size, size, {
            snapshot,
            interpolation: 0,
            particles: particlesRef.current,
            theme,
          });
        }
      }

      if (currentStatus === "playing") {
        if (lastTickRef.current === 0) {
          lastTickRef.current = now;
        }

        const delta = now - lastTickRef.current;
        lastTickRef.current = now;

        const state = useGameStore.getState();
        if (state.mode === "survival" && gameStartRef.current > 0) {
          const elapsed = now - gameStartRef.current;
          const level = Math.floor(elapsed / SURVIVAL_SPEED_INTERVAL_MS);
          if (level !== state.survivalLevel) {
            useGameStore.setState({ survivalLevel: level });
          }
        }

        accumulatorRef.current += delta;
        const tickMs = getCurrentTickMs(useGameStore.getState());

        while (accumulatorRef.current >= tickMs) {
          const prevScore = useGameStore.getState().snapshot?.score ?? 0;
          useGameStore.getState().tick(now);
          const newSnapshot = useGameStore.getState().snapshot;

          if (
            newSnapshot &&
            newSnapshot.score > prevScore &&
            canvasRef.current
          ) {
            const cellSize = canvasSizeRef.current / newSnapshot.gridSize;
            const head = newSnapshot.snake[newSnapshot.snake.length - 1];
            particlesRef.current.push(
              ...createEatParticles(
                head.x,
                head.y,
                cellSize,
                theme.foodGlow,
                10
              )
            );
            if (useSettingsStore.getState().soundEnabled) {
              playSound("eat", true);
            }
          }

          accumulatorRef.current -= tickMs;

          if (useGameStore.getState().status !== "playing") break;
        }
      } else {
        lastTickRef.current = 0;
      }

      requestAnimationFrame(loop);
    };

    const id = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(id);
      observer.disconnect();
    };
  }, [canvasRef, status, sessionId]);
}
