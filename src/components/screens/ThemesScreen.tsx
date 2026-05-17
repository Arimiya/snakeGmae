"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { playSound } from "@/services/audio";
import { useGameStore } from "@/store/gameStore";
import {
  THEMES,
  useSettingsStore,
  type ThemeId,
} from "@/store/settingsStore";

export function ThemesScreen() {
  const setScreen = useGameStore((s) => s.setScreen);
  const themeId = useSettingsStore((s) => s.themeId);
  const unlockedThemes = useSettingsStore((s) => s.unlockedThemes);
  const setThemeId = useSettingsStore((s) => s.setThemeId);
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);

  const select = (id: ThemeId) => {
    if (!unlockedThemes.includes(id)) return;
    playSound("click", soundEnabled);
    setThemeId(id);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex w-full max-w-md flex-col items-center gap-6"
    >
      <h2 className="text-2xl font-bold text-white">Themes</h2>
      <GlassPanel className="w-full space-y-3">
        {(Object.keys(THEMES) as ThemeId[]).map((id) => {
          const theme = THEMES[id];
          const unlocked = unlockedThemes.includes(id);
          return (
            <button
              key={id}
              type="button"
              disabled={!unlocked}
              onClick={() => select(id)}
              className={`flex w-full items-center gap-4 rounded-xl border p-3 text-left transition-colors ${
                themeId === id
                  ? "border-cyan-500/50 bg-cyan-500/10"
                  : "border-white/10 hover:bg-white/5 disabled:opacity-40"
              }`}
            >
              <div className="flex gap-1">
                <span
                  className="h-8 w-8 rounded-lg"
                  style={{ background: theme.colors.snakeHead }}
                />
                <span
                  className="h-8 w-8 rounded-lg"
                  style={{ background: theme.colors.food }}
                />
                <span
                  className="h-8 w-8 rounded-lg"
                  style={{ background: theme.colors.background }}
                />
              </div>
              <div>
                <span className="block text-sm font-medium text-white">
                  {theme.name}
                </span>
                <span className="text-xs text-gray-500">
                  {unlocked
                    ? themeId === id
                      ? "Selected"
                      : "Tap to select"
                    : "Score 50+ (arcade) or 100+ (minimal) to unlock"}
                </span>
              </div>
            </button>
          );
        })}
      </GlassPanel>
      <Button variant="secondary" className="touch-target w-full max-w-xs" onClick={() => setScreen("menu")}>
        Back
      </Button>
    </motion.div>
  );
}
