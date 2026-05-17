import type { GameSnapshot } from "@/types/game";
import type { ThemeColors } from "@/store/settingsStore";

export type RenderState = {
  snapshot: GameSnapshot;
  interpolation: number;
  particles: Particle[];
  theme: ThemeColors;
};

export type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
};

export function createEatParticles(
  cellX: number,
  cellY: number,
  cellSize: number,
  color: string,
  count = 8
): Particle[] {
  const cx = cellX * cellSize + cellSize / 2;
  const cy = cellY * cellSize + cellSize / 2;
  return Array.from({ length: count }, () => ({
    x: cx,
    y: cy,
    vx: (Math.random() - 0.5) * 6,
    vy: (Math.random() - 0.5) * 6,
    life: 1,
    color,
  }));
}

export function updateParticles(particles: Particle[], dt: number): Particle[] {
  return particles
    .map((p) => ({
      ...p,
      x: p.x + p.vx,
      y: p.y + p.vy,
      life: p.life - dt * 2,
      vy: p.vy + 0.15,
    }))
    .filter((p) => p.life > 0);
}

export function renderGame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: RenderState
): void {
  const { snapshot, interpolation, particles, theme } = state;
  const cellSize = width / snapshot.gridSize;

  ctx.fillStyle = theme.background;
  ctx.fillRect(0, 0, width, height);

  drawGrid(ctx, width, height, snapshot.gridSize, theme.grid);

  const prevSnake = snapshot.snake;
  for (let i = 0; i < prevSnake.length; i++) {
    const segment = prevSnake[i];
    const isHead = i === prevSnake.length - 1;
    const alpha = 0.4 + (i / prevSnake.length) * 0.6;
    const padding = isHead ? 1 : 2;
    const glow = isHead ? theme.snakeHead : theme.snakeBody;

    ctx.shadowBlur = isHead ? 12 : 4;
    ctx.shadowColor = glow;
    ctx.fillStyle = isHead ? theme.snakeHead : theme.snakeBody;
    ctx.globalAlpha = alpha;

    const x = segment.x * cellSize + padding;
    const y = segment.y * cellSize + padding;
    const size = cellSize - padding * 2;
    const radius = isHead ? size * 0.35 : size * 0.25;

    roundRect(ctx, x, y, size, size, radius);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }

  const food = snapshot.food;
  const pulse = 0.85 + Math.sin(Date.now() / 200) * 0.15;
  const foodPadding = cellSize * (1 - pulse) * 0.5;
  ctx.shadowBlur = 16;
  ctx.shadowColor = theme.foodGlow;
  ctx.fillStyle =
    food.type === "bonus" ? theme.foodBonus : theme.food;
  roundRect(
    ctx,
    food.position.x * cellSize + foodPadding,
    food.position.y * cellSize + foodPadding,
    cellSize - foodPadding * 2,
    cellSize - foodPadding * 2,
    cellSize * 0.4
  );
  ctx.fill();
  ctx.shadowBlur = 0;

  if (snapshot.powerUp) {
    const pu = snapshot.powerUp;
    ctx.fillStyle = theme.powerUp;
    ctx.shadowBlur = 10;
    ctx.shadowColor = theme.powerUp;
    ctx.beginPath();
    ctx.arc(
      pu.position.x * cellSize + cellSize / 2,
      pu.position.y * cellSize + cellSize / 2,
      cellSize * 0.3,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  for (const p of particles) {
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3 * p.life, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  if (snapshot.shieldActive) {
    const head = snapshot.snake[snapshot.snake.length - 1];
    ctx.strokeStyle = theme.shield;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(
      head.x * cellSize + cellSize / 2,
      head.y * cellSize + cellSize / 2,
      cellSize * 0.55,
      0,
      Math.PI * 2
    );
    ctx.stroke();
  }

  void interpolation;
}

function drawGrid(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  gridSize: number,
  color: string
): void {
  const cellSize = width / gridSize;
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.5;
  for (let i = 0; i <= gridSize; i++) {
    ctx.beginPath();
    ctx.moveTo(i * cellSize, 0);
    ctx.lineTo(i * cellSize, height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * cellSize);
    ctx.lineTo(width, i * cellSize);
    ctx.stroke();
  }
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}
