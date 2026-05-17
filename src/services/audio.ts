type SoundId = "eat" | "die" | "click" | "powerUp";

const frequencies: Record<SoundId, number[]> = {
  eat: [523, 659],
  die: [392, 330, 262],
  click: [440],
  powerUp: [523, 659, 784],
};

export function playSound(id: SoundId, enabled: boolean): void {
  if (!enabled || typeof window === "undefined") return;

  try {
    const ctx = new AudioContext();
    const freqs = frequencies[id];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = id === "die" ? "sawtooth" : "sine";
      const start = ctx.currentTime + i * 0.08;
      gain.gain.setValueAtTime(0.15, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.15);
      osc.start(start);
      osc.stop(start + 0.15);
    });
    setTimeout(() => ctx.close(), 500);
  } catch {
    /* Web Audio unavailable */
  }
}
