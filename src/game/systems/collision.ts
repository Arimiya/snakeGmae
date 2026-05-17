import { isOutOfBounds, positionsEqual } from "@/game/utils/coords";
import type { Position } from "@/types/game";

export function checkWallCollision(
  head: Position,
  gridSize: number
): boolean {
  return isOutOfBounds(head, gridSize);
}

export function checkSelfCollision(
  head: Position,
  snake: Position[]
): boolean {
  return snake.some((segment, index) => {
    if (index === snake.length - 1) return false;
    return positionsEqual(head, segment);
  });
}

export function checkCollision(
  head: Position,
  snake: Position[],
  gridSize: number
): boolean {
  return (
    checkWallCollision(head, gridSize) || checkSelfCollision(head, snake)
  );
}
