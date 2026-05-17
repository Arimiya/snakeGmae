import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GameMode } from "@/types/game";

export type ThemeId = "neon" | "arcade" | "minimal";

export type ThemeColors = {
  background: string;
  grid: string;
  snakeHead: string;
  snakeBody: string;
  food: string;
  foodBonus: string;
  foodGlow: string;
  powerUp: string;
  shield: string;
};

export const THEMES: Record<ThemeId, { name: string; colors: ThemeColors }> = {
  neon: {
    name: "Neon Cyber",
    colors: {
      background: "#0a0e17",
      grid: "rgba(0, 255, 200, 0.06)",
      snakeHead: "#00ffc8",
      snakeBody: "#00b894",
      food: "#ff6b9d",
      foodBonus: "#ffd93d",
      foodGlow: "#ff6b9d",
      powerUp: "#a78bfa",
      shield: "#60a5fa",
    },
  },
  arcade: {
    name: "Retro Arcade",
    colors: {
      background: "#1a0a2e",
      grid: "rgba(255, 107, 157, 0.08)",
      snakeHead: "#ff6b9d",
      snakeBody: "#c44569",
      food: "#f8b500",
      foodBonus: "#00d9ff",
      foodGlow: "#f8b500",
      powerUp: "#7bed9f",
      shield: "#70a1ff",
    },
  },
  minimal: {
    name: "Minimal Dark",
    colors: {
      background: "#111827",
      grid: "rgba(255, 255, 255, 0.04)",
      snakeHead: "#f9fafb",
      snakeBody: "#9ca3af",
      food: "#ef4444",
      foodBonus: "#f59e0b",
      foodGlow: "#ef4444",
      powerUp: "#8b5cf6",
      shield: "#3b82f6",
    },
  },
};

type SettingsState = {
  soundEnabled: boolean;
  musicEnabled: boolean;
  themeId: ThemeId;
  unlockedThemes: ThemeId[];
  selectedMode: GameMode;
  setSoundEnabled: (v: boolean) => void;
  setMusicEnabled: (v: boolean) => void;
  setThemeId: (id: ThemeId) => void;
  unlockTheme: (id: ThemeId) => void;
  setSelectedMode: (mode: GameMode) => void;
  getThemeColors: () => ThemeColors;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      soundEnabled: true,
      musicEnabled: true,
      themeId: "neon",
      unlockedThemes: ["neon"],
      selectedMode: "classic",
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
      setMusicEnabled: (musicEnabled) => set({ musicEnabled }),
      setThemeId: (themeId) => set({ themeId }),
      unlockTheme: (id) =>
        set((s) => ({
          unlockedThemes: s.unlockedThemes.includes(id)
            ? s.unlockedThemes
            : [...s.unlockedThemes, id],
        })),
      setSelectedMode: (selectedMode) => set({ selectedMode }),
      getThemeColors: () => THEMES[get().themeId].colors,
    }),
    { name: "snakex-settings" }
  )
);
