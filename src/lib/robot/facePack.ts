import type { RobotMood } from "@/components/robot/Robot";

export interface FacePackItem {
  id: string;
  label: string;
  gif: string;
  desc: string;
  mood?: RobotMood;
}

export const FACE_PACK: FacePackItem[] = [
  {
    id: "idle",
    label: "Idle",
    gif: "/faces/idle.gif",
    desc: "Calm blinking eyes watching your desk.",
    mood: "idle",
  },
  {
    id: "angry",
    label: "Grumpy",
    gif: "/faces/angry.gif",
    desc: "Playful furrowed brow when ignored too long.",
  },
  {
    id: "dizzy",
    label: "Dizzy",
    gif: "/faces/dizzy.gif",
    desc: "Spinning orange spirals after a shake.",
    mood: "dizzy",
  },
  {
    id: "happy",
    label: "Happy",
    gif: "/faces/happy.gif",
    desc: "Bouncing smile and cheerful curved eyes.",
    mood: "happy",
  },
  {
    id: "love",
    label: "Love",
    gif: "/faces/love.gif",
    desc: "Warm pulsing hearts on a gentle hold.",
    mood: "love",
  },
  {
    id: "wink",
    label: "Wink",
    gif: "/faces/wink.gif",
    desc: "Cheeky wink to break up a long session.",
    mood: "wink",
  },
  {
    id: "sleepy",
    label: "Sleepy",
    gif: "/faces/sleepy.gif",
    desc: "Drifting off with floating Zs at night.",
    mood: "sleepy",
  },
  {
    id: "surprised",
    label: "Surprised",
    gif: "/faces/surprised.gif",
    desc: "Wide-eyed reaction to sudden taps.",
  },
  {
    id: "focus",
    label: "Focus",
    gif: "/faces/focus.gif",
    desc: "Locked-in Pomodoro concentration scan.",
  },
  {
    id: "talk",
    label: "Speaking",
    gif: "/faces/talk.gif",
    desc: "Animated mouth bar synced to speech.",
    mood: "talk",
  },
  {
    id: "cool",
    label: "Cool",
    gif: "/faces/cool.gif",
    desc: "Orange visor shades with a subtle glint.",
  },
  {
    id: "sad",
    label: "Sad",
    gif: "/faces/sad.gif",
    desc: "Puppy-dog eyes when it misses you.",
  },
];
