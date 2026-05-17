"use client";

import type { Direction } from "@/types/game";

type Props = {
  onDirection: (dir: Direction) => void;
  onPause?: () => void;
  disabled?: boolean;
  showPause?: boolean;
};

const btnClass =
  "touch-target flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-2xl border border-white/15 bg-white/8 text-2xl text-cyan-400 active:scale-95 active:bg-cyan-500/25 transition-transform select-none touch-manipulation sm:h-14 sm:w-14";

export function TouchControls({
  onDirection,
  onPause,
  disabled,
  showPause,
}: Props) {
  if (disabled && !showPause) return null;

  const press = (dir: Direction) => (e: React.PointerEvent) => {
    e.preventDefault();
    if (!disabled) onDirection(dir);
  };

  return (
    <div
      className="w-full shrink-0 pb-[max(0.25rem,env(safe-area-inset-bottom))] sm:hidden"
      aria-label="Direction controls"
    >
      <div className="mx-auto grid max-w-[280px] grid-cols-3 place-items-center gap-2.5">
        <div />
        <button
          type="button"
          aria-label="Up"
          className={btnClass}
          onPointerDown={press("up")}
        >
          ▲
        </button>
        <div />
        <button
          type="button"
          aria-label="Left"
          className={btnClass}
          onPointerDown={press("left")}
        >
          ◀
        </button>
        <button
          type="button"
          aria-label="Down"
          className={btnClass}
          onPointerDown={press("down")}
        >
          ▼
        </button>
        <button
          type="button"
          aria-label="Right"
          className={btnClass}
          onPointerDown={press("right")}
        >
          ▶
        </button>
      </div>

      {showPause && onPause && (
        <button
          type="button"
          onClick={onPause}
          className="touch-target mt-3 w-full rounded-xl border border-white/10 bg-white/5 py-3 text-sm font-medium text-gray-300"
        >
          Pause
        </button>
      )}
    </div>
  );
}
