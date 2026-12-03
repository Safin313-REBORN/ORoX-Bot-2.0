import { create } from "zustand";
import type { RobotMood } from "@/lib/sound";

export type RobotView = "face" | "clock" | "weather";

interface RobotState {
  mood: RobotMood;
  view: RobotView;
  sound: boolean;
  setMood: (mood: RobotMood) => void;
  setView: (view: RobotView) => void;
  toggleSound: () => void;
}

export const useRobotStore = create<RobotState>((set) => ({
  mood: "idle",
  view: "face",
  sound: true,
  setMood: (mood) => set({ mood }),
  setView: (view) => set({ view }),
  toggleSound: () => set((s) => ({ sound: !s.sound })),
}));
