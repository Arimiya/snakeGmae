"use client";

import { useEffect, useRef } from "react";
import { GameCanvas } from "@/components/game/GameCanvas";
import { GameHUD } from "@/components/game/GameHUD";
import { TouchControls } from "@/components/game/TouchControls";
import { GameOverScreen } from "@/components/screens/GameOverScreen";
import { useBodyScrollLock } from "@/game/hooks/useBodyScrollLock";
import { playSound } from "@/services/audio";
import { useGameStore } from "@/store/gameStore";
import { useSettingsStore } from "@/store/settingsStore";

export function GameView() {
  const status = useGameStore((s) => s.status);
  const setDirection = useGameStore((s) => s.setDirection);
  const pauseGame = useGameStore((s) => s.pauseGame);
  const resumeGame = useGameStore((s) => s.resumeGame);
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);
  const wasGameOver = useRef(false);

  const isActive =
    status === "playing" || status === "paused" || status === "gameover";
  useBodyScrollLock(isActive);

  useEffect(() => {
    if (status === "gameover" && !wasGameOver.current) {
      playSound("die", soundEnabled);
    }
    wasGameOver.current = status === "gameover";
  }, [status, soundEnabled]);

  return (
    <div className="game-shell relative flex w-full flex-col gap-2 sm:gap-4">
      <GameHUD onPause={pauseGame} />

      <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
        <GameCanvas />
      </div>

      <TouchControls
        onDirection={setDirection}
        onPause={pauseGame}
        disabled={status !== "playing"}
        showPause={status === "playing"}
      />

      {status === "paused" && (
        <button
          type="button"
          onClick={resumeGame}
          className="touch-target w-full rounded-xl border border-cyan-500/30 bg-cyan-500/10 py-3 text-sm font-medium text-cyan-400 sm:hidden"
        >
          Resume
        </button>
      )}

      {status === "gameover" && <GameOverScreen />}
    </div>
  );
}
