export const GRID_SIZE = 20;
export const INITIAL_SNAKE_LENGTH = 3;
export const BASE_TICK_MS = 140;
export const MIN_TICK_MS = 60;
export const SPEED_INCREASE_EVERY = 5;
export const TICK_MS_DECREMENT = 8;

export const SCORE_NORMAL = 10;
export const SCORE_BONUS = 25;
export const COMBO_WINDOW_MS = 2000;
export const COMBO_MULTIPLIER_STEP = 0.25;
export const MAX_COMBO_MULTIPLIER = 3;

export const TIME_ATTACK_DURATION_MS = 60_000;
export const SURVIVAL_SPEED_INTERVAL_MS = 15_000;

export const POWER_UP_CHANCE = 0.12;
export const POWER_UP_DURATION_MS = 5000;

export const KEY_MAP: Record<string, import("@/types/game").Direction> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  w: "up",
  W: "up",
  s: "down",
  S: "down",
  a: "left",
  A: "left",
  d: "right",
  D: "right",
};

export const OPPOSITE: Record<
  import("@/types/game").Direction,
  import("@/types/game").Direction
> = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
};
