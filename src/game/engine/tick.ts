import { maybeSpawnPowerUp, spawnFood } from "@/game/systems/spawn";
import {
  BASE_TICK_MS,
  INITIAL_SNAKE_LENGTH,
  MAX_COMBO_MULTIPLIER,
  MIN_TICK_MS,
  OPPOSITE,
  SCORE_BONUS,
  SCORE_NORMAL,
  SPEED_INCREASE_EVERY,
  TICK_MS_DECREMENT,
} from "@/game/utils/constants";
import {
  createInitialSnake,
  getNextHead,
  positionsEqual,
} from "@/game/utils/coords";
import type {
  Direction,
  Food,
  GameMode,
  GameSnapshot,
  PowerUp,
  PowerUpType,
} from "@/types/game";

export type TickResult = {
  snapshot: GameSnapshot;
  ate: boolean;
  gameOver: boolean;
  pointsEarned: number;
};

export function getTickInterval(
  score: number,
  mode: GameMode,
  survivalBonus: number
): number {
  const level = Math.floor(score / SPEED_INCREASE_EVERY);
  let interval =
    BASE_TICK_MS - level * TICK_MS_DECREMENT - survivalBonus * TICK_MS_DECREMENT;
  if (mode === "survival") {
    interval -= survivalBonus * 5;
  }
  if (mode === "endless") {
    interval = Math.max(MIN_TICK_MS, interval - Math.floor(score / 20) * 2);
  }
  return Math.max(MIN_TICK_MS, interval);
}

export function createInitialSnapshot(
  gridSize: number = 20
): GameSnapshot {
  const snake = createInitialSnake(gridSize, INITIAL_SNAKE_LENGTH);
  const food = spawnFood(gridSize, snake);
  return {
    snake,
    direction: "right",
    nextDirection: "right",
    food,
    score: 0,
    gridSize,
    tick: 0,
    shieldActive: false,
    ghostActive: false,
    doubleScoreActive: false,
    powerUp: null,
  };
}

function applyPowerUp(
  _snapshot: GameSnapshot,
  type: PowerUpType
): Partial<GameSnapshot> {
  switch (type) {
    case "shield":
      return { shieldActive: true };
    case "ghost":
      return { ghostActive: true };
    case "double":
      return { doubleScoreActive: true };
    case "speed":
    case "slow":
      return {};
    default:
      return {};
  }
}

export function resolveDirection(
  current: Direction,
  requested: Direction
): Direction {
  if (OPPOSITE[current] === requested) return current;
  return requested;
}

export function stepGame(
  snapshot: GameSnapshot,
  comboMultiplier: number,
  now: number
): TickResult {
  const direction = snapshot.nextDirection;
  const head = snapshot.snake[snapshot.snake.length - 1];
  const newHead = getNextHead(head, direction);

  const wallHit =
    newHead.x < 0 ||
    newHead.y < 0 ||
    newHead.x >= snapshot.gridSize ||
    newHead.y >= snapshot.gridSize;

  if (wallHit && !snapshot.ghostActive) {
    if (snapshot.shieldActive) {
      return {
        snapshot: {
          ...snapshot,
          direction,
          shieldActive: false,
          snake: [...snapshot.snake.slice(1), newHead],
          tick: snapshot.tick + 1,
        },
        ate: false,
        gameOver: false,
        pointsEarned: 0,
      };
    }
    return { snapshot, ate: false, gameOver: true, pointsEarned: 0 };
  }

  const wrappedHead = snapshot.ghostActive
    ? {
        x: (newHead.x + snapshot.gridSize) % snapshot.gridSize,
        y: (newHead.y + snapshot.gridSize) % snapshot.gridSize,
      }
    : newHead;

  const willEatFood = positionsEqual(wrappedHead, snapshot.food.position);
  const bodyToCheck = willEatFood
    ? snapshot.snake
    : snapshot.snake.slice(0, -1);

  if (
    !snapshot.ghostActive &&
    !snapshot.shieldActive &&
    bodyToCheck.some((s) => positionsEqual(wrappedHead, s))
  ) {
    return { snapshot, ate: false, gameOver: true, pointsEarned: 0 };
  }

  if (
    snapshot.shieldActive &&
    bodyToCheck.some((s) => positionsEqual(wrappedHead, s))
  ) {
    return {
      snapshot: {
        ...snapshot,
        direction,
        shieldActive: false,
        snake: [...snapshot.snake.slice(1), wrappedHead],
        tick: snapshot.tick + 1,
      },
      ate: false,
      gameOver: false,
      pointsEarned: 0,
    };
  }

  const ateFood = willEatFood;
  let atePowerUp = false;
  let powerUp: PowerUp | null = snapshot.powerUp;

  if (
    powerUp &&
    positionsEqual(wrappedHead, powerUp.position) &&
    now < powerUp.expiresAt
  ) {
    atePowerUp = true;
    powerUp = null;
  }

  if (powerUp && now >= powerUp.expiresAt) {
    powerUp = null;
  }

  let newSnake: typeof snapshot.snake;
  if (ateFood) {
    newSnake = [...snapshot.snake, wrappedHead];
  } else {
    newSnake = [...snapshot.snake.slice(1), wrappedHead];
  }

  let pointsEarned = 0;
  let newFood: Food = snapshot.food;
  let shieldActive = snapshot.shieldActive;
  let ghostActive = snapshot.ghostActive;
  let doubleScoreActive = snapshot.doubleScoreActive;

  if (ateFood) {
    const base =
      snapshot.food.type === "bonus" ? SCORE_BONUS : SCORE_NORMAL;
    const mult = snapshot.doubleScoreActive
      ? 2
      : 1;
    pointsEarned = Math.floor(base * mult * comboMultiplier);
    newFood = spawnFood(snapshot.gridSize, newSnake, powerUp ? [powerUp.position] : []);
    if (!powerUp) {
      powerUp = maybeSpawnPowerUp(
        snapshot.gridSize,
        newSnake,
        newFood.position,
        now
      );
    }
  }

  if (atePowerUp && snapshot.powerUp) {
    const effects = applyPowerUp(snapshot, snapshot.powerUp.type);
    if (effects.shieldActive) shieldActive = true;
    if (effects.ghostActive) ghostActive = true;
    if (effects.doubleScoreActive) doubleScoreActive = true;
  }

  const newSnapshot: GameSnapshot = {
    ...snapshot,
    snake: newSnake,
    direction,
    food: newFood,
    score: snapshot.score + pointsEarned,
    tick: snapshot.tick + 1,
    powerUp,
    shieldActive,
    ghostActive,
    doubleScoreActive,
  };

  return {
    snapshot: newSnapshot,
    ate: ateFood,
    gameOver: false,
    pointsEarned,
  };
}

export function clampComboMultiplier(combo: number): number {
  return Math.min(MAX_COMBO_MULTIPLIER, 1 + combo * 0.25);
}
