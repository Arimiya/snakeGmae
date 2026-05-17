"use client";

import { GameView } from "@/components/game/GameView";
import { HydrationGate } from "@/components/HydrationGate";
import { LeaderboardScreen } from "@/components/screens/LeaderboardScreen";
import { MainMenu } from "@/components/screens/MainMenu";
import { SettingsScreen } from "@/components/screens/SettingsScreen";
import { ThemesScreen } from "@/components/screens/ThemesScreen";
import { useGameStore } from "@/store/gameStore";

export function SnakeApp() {
  const screen = useGameStore((s) => s.screen);
  const isGame = screen === "game";

  return (
    <HydrationGate>
      <main
        className={`app-shell flex w-full flex-col items-center ${
          isGame
            ? "justify-stretch py-2 sm:justify-center sm:py-4"
            : "justify-center py-4 sm:py-8"
        }`}
      >
        {screen === "game" && <GameView />}
        {screen === "menu" && <MainMenu />}
        {screen === "settings" && <SettingsScreen />}
        {screen === "themes" && <ThemesScreen />}
        {screen === "leaderboard" && <LeaderboardScreen />}
      </main>
    </HydrationGate>
  );
}
