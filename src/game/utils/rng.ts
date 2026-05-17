import type { Position } from "@/types/game";

export function randomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

export function randomPosition(
  gridSize: number,
  occupied: Position[]
): Position {
  const occupiedSet = new Set(occupied.map((p) => `${p.x},${p.y}`));
  let attempts = 0;
  const maxAttempts = gridSize * gridSize;

  while (attempts < maxAttempts) {
    const pos = { x: randomInt(gridSize), y: randomInt(gridSize) };
    if (!occupiedSet.has(`${pos.x},${pos.y}`)) {
      return pos;
    }
    attempts++;
  }

  return { x: 0, y: 0 };
}
