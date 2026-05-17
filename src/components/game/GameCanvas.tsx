"use client";

import { useRef } from "react";
import { useGameLoop } from "@/game/hooks/useGameLoop";
import { useInput } from "@/game/hooks/useInput";
import { useGameStore } from "@/store/gameStore";

export function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useGameLoop(canvasRef);
  useInput(canvasRef);

  const status = useGameStore((s) => s.status);

  return (
    <div className="game-board relative w-full">
      <canvas
        ref={canvasRef}
        className="h-full w-full rounded-xl border border-cyan-500/20 shadow-2xl shadow-cyan-500/10 sm:rounded-2xl"
        aria-label="Snake game board — swipe to steer"
        role="img"
      />
      {status === "paused" && (
        <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/60 backdrop-blur-sm sm:rounded-2xl">
          <span className="text-xl font-bold tracking-widest text-cyan-400 sm:text-2xl">
            PAUSED
          </span>
        </div>
      )}
      <p className="pointer-events-none absolute bottom-2 left-0 right-0 text-center text-[10px] text-gray-600 sm:hidden">
        Swipe on board or use buttons below
      </p>
    </div>
  );
}
