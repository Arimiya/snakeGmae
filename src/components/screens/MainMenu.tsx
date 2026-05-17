"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { playSound } from "@/services/audio";
import { useGameStore } from "@/store/gameStore";
import { useSettingsStore } from "@/store/settingsStore";
import type { GameMode } from "@/types/game";

const MODES: { id: GameMode; label: string; desc: string }[] = [
  { id: "classic", label: "Classic", desc: "Traditional snake" },
  { id: "timeAttack", label: "Time Attack", desc: "60 seconds max score" },
  { id: "survival", label: "Survival", desc: "Speed increases over time" },
  { id: "endless", label: "Endless", desc: "Wrap around edges" },
];

export function MainMenu() {
  const highScore = useGameStore((s) => s.highScore);
  const startGame = useGameStore((s) => s.startGame);
  const setScreen = useGameStore((s) => s.setScreen);
  const selectedMode = useSettingsStore((s) => s.selectedMode);
  const setSelectedMode = useSettingsStore((s) => s.setSelectedMode);
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);

  const play = () => {
    playSound("click", soundEnabled);
    startGame(selectedMode);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex w-full max-w-md flex-col items-center gap-5 sm:gap-8"
    >
      <div className="text-center px-2">
        <h1 className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-5xl">
          SnakeX
        </h1>
        <p className="mt-2 text-xs text-gray-500 sm:text-sm">
          Modern arcade snake · Best {highScore}
        </p>
      </div>

      <GlassPanel className="w-full space-y-4 p-4 sm:p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
          Game mode
        </p>
        <div className="grid grid-cols-1 gap-2 xs:grid-cols-2 min-[400px]:grid-cols-2">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                playSound("click", soundEnabled);
                setSelectedMode(m.id);
              }}
              className={`touch-target rounded-xl border p-3 text-left transition-colors ${
                selectedMode === m.id
                  ? "border-cyan-500/50 bg-cyan-500/10"
                  : "border-white/10 active:bg-white/10"
              }`}
            >
              <span className="block text-sm font-semibold text-white">
                {m.label}
              </span>
              <span className="mt-0.5 block text-xs text-gray-500">
                {m.desc}
              </span>
            </button>
          ))}
        </div>

        <Button className="touch-target w-full py-4 text-base" onClick={play}>
          Play
        </Button>

        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="secondary"
            className="touch-target w-full"
            onClick={() => {
              playSound("click", soundEnabled);
              setScreen("leaderboard");
            }}
          >
            Scores
          </Button>
          <Button
            variant="secondary"
            className="touch-target w-full"
            onClick={() => {
              playSound("click", soundEnabled);
              setScreen("themes");
            }}
          >
            Themes
          </Button>
        </div>

        <Button
          variant="ghost"
          className="touch-target w-full"
          onClick={() => {
            playSound("click", soundEnabled);
            setScreen("settings");
          }}
        >
          Settings
        </Button>
      </GlassPanel>

      <p className="px-4 text-center text-[11px] leading-relaxed text-gray-600 sm:text-xs">
        <span className="sm:hidden">Swipe on the board or use the D-pad below</span>
        <span className="hidden sm:inline">
          Arrow keys / WASD on desktop · Swipe on mobile
        </span>
      </p>
    </motion.div>
  );
}
