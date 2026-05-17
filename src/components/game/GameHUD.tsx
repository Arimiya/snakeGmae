"use client";

import { useGameStore } from "@/store/gameStore";

type Props = {
  onPause: () => void;
};

export function GameHUD({ onPause }: Props) {
  const score = useGameStore((s) => s.snapshot?.score ?? 0);
  const highScore = useGameStore((s) => s.highScore);
  const comboMultiplier = useGameStore((s) => s.comboMultiplier);
  const mode = useGameStore((s) => s.mode);
  const timeRemaining = useGameStore((s) => s.timeRemaining);

  const seconds =
    mode === "timeAttack" ? Math.ceil(timeRemaining / 1000) : null;

  return (
    <header className="flex w-full shrink-0 items-center justify-between gap-2 sm:gap-4">
      <div className="min-w-0 flex-1">
        <span className="text-[10px] font-medium uppercase tracking-wider text-gray-500 sm:text-xs">
          Score
        </span>
        <p className="text-2xl font-bold tabular-nums text-cyan-400 sm:text-3xl">
          {score}
        </p>
        {comboMultiplier > 1 && (
          <span className="text-[10px] text-amber-400 sm:text-xs">
            Combo ×{comboMultiplier.toFixed(2)}
          </span>
        )}
      </div>

      {seconds !== null && (
        <div className="text-center px-1">
          <span className="text-[10px] font-medium uppercase tracking-wider text-gray-500 sm:text-xs">
            Time
          </span>
          <p className="text-xl font-bold text-pink-400 sm:text-2xl">{seconds}s</p>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col items-end">
        <span className="text-[10px] font-medium uppercase tracking-wider text-gray-500 sm:text-xs">
          Best
        </span>
        <p className="text-base font-semibold tabular-nums text-gray-300 sm:text-lg">
          {highScore}
        </p>
        <button
          type="button"
          onClick={onPause}
          className="touch-target mt-1 hidden rounded-lg border border-white/10 px-4 py-2 text-xs text-gray-400 hover:bg-white/5 hover:text-white sm:inline-flex sm:items-center sm:justify-center"
          aria-label="Pause game"
        >
          Pause
        </button>
      </div>
    </header>
  );
}
