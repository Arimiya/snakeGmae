import { POWER_UP_CHANCE } from "@/game/utils/constants";
import { randomPosition } from "@/game/utils/rng";
import type { Food, FoodType, Position, PowerUp, PowerUpType } from "@/types/game";

const POWER_UP_TYPES: PowerUpType[] = [
  "speed",
  "slow",
  "shield",
  "double",
  "ghost",
];

export function spawnFood(
  gridSize: number,
  snake: Position[],
  extraOccupied: Position[] = []
): Food {
  const occupied = [...snake, ...extraOccupied];
  const position = randomPosition(gridSize, occupied);
  const type: FoodType = Math.random() < 0.15 ? "bonus" : "normal";
  return { position, type };
}

export function maybeSpawnPowerUp(
  gridSize: number,
  snake: Position[],
  food: Position,
  now: number
): PowerUp | null {
  if (Math.random() > POWER_UP_CHANCE) return null;

  const type = POWER_UP_TYPES[Math.floor(Math.random() * POWER_UP_TYPES.length)];
  const position = randomPosition(gridSize, [...snake, food]);

  return {
    type,
    position,
    expiresAt: now + 8000,
  };
}
