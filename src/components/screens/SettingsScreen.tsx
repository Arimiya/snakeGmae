"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { playSound } from "@/services/audio";
import { useGameStore } from "@/store/gameStore";
import { useSettingsStore } from "@/store/settingsStore";

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4">
      <span className="text-sm text-gray-300">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 rounded-full transition-colors ${
          checked ? "bg-cyan-500" : "bg-gray-700"
        }`}
      >
        <span
          className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
            checked ? "left-5" : "left-0.5"
          }`}
        />
      </button>
    </label>
  );
}

export function SettingsScreen() {
  const setScreen = useGameStore((s) => s.setScreen);
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);
  const musicEnabled = useSettingsStore((s) => s.musicEnabled);
  const setSoundEnabled = useSettingsStore((s) => s.setSoundEnabled);
  const setMusicEnabled = useSettingsStore((s) => s.setMusicEnabled);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex w-full max-w-md flex-col items-center gap-6 px-1"
    >
      <h2 className="text-2xl font-bold text-white">Settings</h2>
      <GlassPanel className="w-full space-y-5">
        <Toggle
          label="Sound effects"
          checked={soundEnabled}
          onChange={(v) => {
            setSoundEnabled(v);
            if (v) playSound("click", true);
          }}
        />
        <Toggle
          label="Background music"
          checked={musicEnabled}
          onChange={setMusicEnabled}
        />
      </GlassPanel>
      <Button variant="secondary" className="touch-target w-full max-w-xs" onClick={() => setScreen("menu")}>
        Back
      </Button>
    </motion.div>
  );
}
