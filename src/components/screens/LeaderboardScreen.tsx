"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { useGameStore } from "@/store/gameStore";

export function LeaderboardScreen() {
  const setScreen = useGameStore((s) => s.setScreen);
  const highScore = useGameStore((s) => s.highScore);

  const entries = [
    { rank: 1, name: "You", score: highScore },
    { rank: 2, name: "—", score: 0 },
    { rank: 3, name: "—", score: 0 },
  ].filter((e) => e.score > 0 || e.rank === 1);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex w-full max-w-md flex-col items-center gap-6"
    >
      <h2 className="text-2xl font-bold text-white">Leaderboard</h2>
      <GlassPanel className="w-full">
        <p className="mb-4 text-center text-xs text-gray-500">
          Local high scores · Online leaderboards coming in Phase 3
        </p>
        <ul className="space-y-2">
          {entries.map((e) => (
            <li
              key={e.rank}
              className="flex items-center justify-between rounded-lg bg-white/5 px-4 py-2"
            >
              <span className="text-cyan-400">#{e.rank}</span>
              <span className="text-gray-300">{e.name}</span>
              <span className="font-bold tabular-nums text-white">
                {e.score}
              </span>
            </li>
          ))}
        </ul>
        {highScore === 0 && (
          <p className="mt-4 text-center text-sm text-gray-500">
            Play a game to set your first score!
          </p>
        )}
      </GlassPanel>
      <Button variant="secondary" className="touch-target w-full max-w-xs" onClick={() => setScreen("menu")}>
        Back
      </Button>
    </motion.div>
  );
}
