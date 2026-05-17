import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  clampComboMultiplier,
  createInitialSnapshot,
  getTickInterval,
  resolveDirection,
  stepGame,
} from "@/game/engine/tick";
import { COMBO_WINDOW_MS, TIME_ATTACK_DURATION_MS } from "@/game/utils/constants";
import type { Direction, GameMode, GameSnapshot, GameStatus } from "@/types/game";

type GameState = {
  sessionId: number;
  status: GameStatus;
  snapshot: GameSnapshot | null;
  highScore: number;
  combo: number;
  comboMultiplier: number;
  lastEatTime: number;
  mode: GameMode;
  timeRemaining: number;
  survivalLevel: number;
  screen: "menu" | "game" | "leaderboard" | "settings" | "themes";
  setScreen: (screen: GameState["screen"]) => void;
  startGame: (mode?: GameMode) => void;
  pauseGame: () => void;
  resumeGame: () => void;
  setDirection: (dir: Direction) => void;
  tick: (now: number) => void;
  endGame: () => void;
  resetToMenu: () => void;
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      sessionId: 0,
      status: "menu",
      snapshot: null,
      highScore: 0,
      combo: 0,
      comboMultiplier: 1,
      lastEatTime: 0,
      mode: "classic",
      timeRemaining: TIME_ATTACK_DURATION_MS,
      survivalLevel: 0,
      screen: "menu",
      setScreen: (screen) => set({ screen }),
      startGame: (mode) => {
        const selectedMode = mode ?? get().mode;
        const snapshot = createInitialSnapshot();
        if (selectedMode === "endless") {
          snapshot.ghostActive = true;
        }
        set({
          sessionId: get().sessionId + 1,
          status: "playing",
          screen: "game",
          mode: selectedMode,
          snapshot,
          combo: 0,
          comboMultiplier: 1,
          lastEatTime: 0,
          timeRemaining: TIME_ATTACK_DURATION_MS,
          survivalLevel: 0,
        });
      },
      pauseGame: () => {
        if (get().status === "playing") set({ status: "paused" });
      },
      resumeGame: () => {
        if (get().status === "paused") set({ status: "playing" });
      },
      setDirection: (dir) => {
        const { snapshot, status } = get();
        if (!snapshot || status !== "playing") return;
        set({
          snapshot: {
            ...snapshot,
            nextDirection: resolveDirection(snapshot.direction, dir),
          },
        });
      },
      tick: (now) => {
        const state = get();
        if (state.status !== "playing" || !state.snapshot) return;

        let combo = state.combo;
        let comboMultiplier = state.comboMultiplier;
        let lastEatTime = state.lastEatTime;

        if (now - lastEatTime > COMBO_WINDOW_MS) {
          combo = 0;
          comboMultiplier = 1;
        }

        const result = stepGame(state.snapshot, comboMultiplier, now);

        if (result.gameOver) {
          get().endGame();
          return;
        }

        if (result.ate) {
          combo += 1;
          comboMultiplier = clampComboMultiplier(combo);
          lastEatTime = now;
        }

        let timeRemaining = state.timeRemaining;
        if (state.mode === "timeAttack") {
          timeRemaining = Math.max(0, timeRemaining - getTickInterval(result.snapshot.score, state.mode, state.survivalLevel));
          if (timeRemaining <= 0) {
            set({
              snapshot: result.snapshot,
              combo,
              comboMultiplier,
              lastEatTime,
              timeRemaining: 0,
            });
            get().endGame();
            return;
          }
        }

        const newHigh =
          result.snapshot.score > state.highScore
            ? result.snapshot.score
            : state.highScore;

        if (result.snapshot.score >= 50) {
          import("@/store/settingsStore").then(({ useSettingsStore }) => {
            useSettingsStore.getState().unlockTheme("arcade");
          });
        }
        if (result.snapshot.score >= 100) {
          import("@/store/settingsStore").then(({ useSettingsStore }) => {
            useSettingsStore.getState().unlockTheme("minimal");
          });
        }

        set({
          snapshot: result.snapshot,
          highScore: newHigh,
          combo,
          comboMultiplier,
          lastEatTime,
          timeRemaining,
        });
      },
      endGame: () => {
        const { snapshot, highScore } = get();
        const score = snapshot?.score ?? 0;
        set({
          status: "gameover",
          highScore: Math.max(highScore, score),
        });
      },
      resetToMenu: () =>
        set({
          status: "menu",
          screen: "menu",
          snapshot: null,
        }),
    }),
    {
      name: "snakex-game",
      partialize: (s) => ({ highScore: s.highScore }),
    }
  )
);

export function getCurrentTickMs(state: ReturnType<typeof useGameStore.getState>): number {
  const score = state.snapshot?.score ?? 0;
  return getTickInterval(score, state.mode, state.survivalLevel);
}
