export type Direction = "up" | "down" | "left" | "right";

export type Position = { x: number; y: number };

export type GameMode = "classic" | "timeAttack" | "survival" | "endless";

export type GameStatus = "menu" | "playing" | "paused" | "gameover";

export type PowerUpType =
  | "speed"
  | "slow"
  | "shield"
  | "double"
  | "ghost";

export type PowerUp = {
  type: PowerUpType;
  position: Position;
  expiresAt: number;
};

export type FoodType = "normal" | "bonus";

export type Food = {
  position: Position;
  type: FoodType;
};

export type SnakeSegment = Position;

export type GameSnapshot = {
  snake: SnakeSegment[];
  direction: Direction;
  nextDirection: Direction;
  food: Food;
  score: number;
  gridSize: number;
  tick: number;
  shieldActive: boolean;
  ghostActive: boolean;
  doubleScoreActive: boolean;
  powerUp: PowerUp | null;
};
