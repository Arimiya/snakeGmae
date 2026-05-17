import type { Direction, Position } from "@/types/game";

export function positionsEqual(a: Position, b: Position): boolean {
  return a.x === b.x && a.y === b.y;
}

export function isOutOfBounds(pos: Position, gridSize: number): boolean {
  return pos.x < 0 || pos.y < 0 || pos.x >= gridSize || pos.y >= gridSize;
}

export function getNextHead(
  head: Position,
  direction: Direction
): Position {
  switch (direction) {
    case "up":
      return { x: head.x, y: head.y - 1 };
    case "down":
      return { x: head.x, y: head.y + 1 };
    case "left":
      return { x: head.x - 1, y: head.y };
    case "right":
      return { x: head.x + 1, y: head.y };
  }
}

export function createInitialSnake(
  gridSize: number,
  length: number
): Position[] {
  const headX = Math.floor(gridSize / 2);
  const startY = Math.floor(gridSize / 2);
  const snake: Position[] = [];
  // Tail first, head last — engine treats snake[length - 1] as the head
  for (let i = length - 1; i >= 0; i--) {
    snake.push({ x: headX - i, y: startY });
  }
  return snake;
}
