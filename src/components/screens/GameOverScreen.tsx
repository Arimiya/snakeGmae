"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { playSound } from "@/services/audio";
import { useGameStore } from "@/store/gameStore";
import { useSettingsStore } from "@/store/settingsStore";

export function GameOverScreen() {
  const score = useGameStore((s) => s.snapshot?.score ?? 0);
  const highScore = useGameStore((s) => s.highScore);
  const startGame = useGameStore((s) => s.startGame);
  const resetToMenu = useGameStore((s) => s.resetToMenu);
  const mode = useGameStore((s) => s.mode);
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);

  const isNewRecord = score >= highScore && score > 0;

  const share = async () => {
    const text = `I scored ${score} on SnakeX! Can you beat me?`;
    if (navigator.share) {
      await navigator.share({ title: "SnakeX", text });
    } else {
      await navigator.clipboard.writeText(text);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="absolute inset-0 z-20 flex items-end justify-center overflow-y-auto bg-black/70 p-3 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-sm pointer-events-auto sm:items-center sm:p-4"
    >
      <GlassPanel className="relative z-30 my-auto w-full max-w-sm text-center pointer-events-auto">
        <h2 className="text-2xl font-bold text-white">Game Over</h2>
        {isNewRecord && (
          <p className="mt-1 text-sm text-amber-400">New high score!</p>
        )}
        <p className="mt-4 text-5xl font-black text-cyan-400">{score}</p>
        <p className="mt-1 text-sm text-gray-500">Best: {highScore}</p>

        <div className="mt-6 flex flex-col gap-2">
          <Button
            onClick={(e) => {
              e.stopPropagation();
              playSound("click", soundEnabled);
              startGame(mode);
            }}
          >
            Play Again
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              playSound("click", soundEnabled);
              void share();
            }}
          >
            Share Score
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              playSound("click", soundEnabled);
              resetToMenu();
            }}
          >
            Main Menu
          </Button>
        </div>
      </GlassPanel>
    </motion.div>
  );
}
