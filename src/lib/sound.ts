export type RobotMood =
  | "idle"
  | "happy"
  | "love"
  | "sleepy"
  | "dizzy"
  | "angry"
  | "wink"
  | "talk";

let sharedCtx: AudioContext | null = null;

export function chirp(
  freq = 600,
  duration = 0.12,
  type: OscillatorType = "sine",
  enabled = true
): void {
  if (!enabled || typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  try {
    sharedCtx = sharedCtx || new AudioCtx();
    if (sharedCtx.state === "suspended") {
      sharedCtx.resume().catch(() => {});
    }
    const osc = sharedCtx.createOscillator();
    const gain = sharedCtx.createGain();
    const now = sharedCtx.currentTime;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.6, now + duration);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration + 0.05);

    osc.connect(gain);
    gain.connect(sharedCtx.destination);
    osc.start();
    osc.stop(now + duration + 0.06);
  } catch {
    // Ignore audio context blocks before user gesture
  }
}

export function playMoodChirp(mood: RobotMood, enabled = true): void {
  const freqMap: Record<RobotMood, number> = {
    idle: 500,
    happy: 700,
    love: 300,
    sleepy: 180,
    dizzy: 200,
    angry: 240,
    wink: 620,
    talk: 550,
  };
  const typeMap: Partial<Record<RobotMood, OscillatorType>> = {
    love: "triangle",
    dizzy: "sawtooth",
    angry: "triangle",
  };
  chirp(freqMap[mood] ?? 600, 0.14, typeMap[mood] ?? "sine", enabled);
}

export function buzz(pattern: number | number[]): void {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore unsupported vibrate
    }
  }
}
