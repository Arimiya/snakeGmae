"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useGameStore } from "@/store/gameStore";
import { useSettingsStore } from "@/store/settingsStore";

export function HydrationGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const gamePersist = (
      useGameStore.persist as { rehydrate?: () => Promise<void> }
    ).rehydrate;
    const settingsPersist = (
      useSettingsStore.persist as { rehydrate?: () => Promise<void> }
    ).rehydrate;

    Promise.all([
      gamePersist?.() ?? Promise.resolve(),
      settingsPersist?.() ?? Promise.resolve(),
    ]).then(() => setReady(true));
  }, []);

  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-gray-500">Loading SnakeX…</p>
      </main>
    );
  }

  return <>{children}</>;
}
