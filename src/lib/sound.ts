export type RobotMood =
  | "idle"
  | "happy"
  | "love"
  | "sleepy"
  | "dizzy"
  | "grumpy";

const MOOD_FREQS: Record<RobotMood, [number, number]> = {
  idle: [520, 580],
  happy: [587, 880],
  love: [659, 987],
  sleepy: [392, 294],
  dizzy: [440, 330],
  grumpy: [240, 180],
};

export function playMoodChirp(mood: RobotMood): void {
  if (typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const [f1, f2] = MOOD_FREQS[mood];

    osc.type = mood === "grumpy" ? "triangle" : "sine";
    osc.frequency.setValueAtTime(f1, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(f2, ctx.currentTime + 0.14);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.19);
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 250);
  } catch {
    // Ignore audio context blocks when user hasn't interacted yet
  }
}
