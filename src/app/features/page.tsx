"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  BellRing,
  CloudSun,
  Hand,
  MessageSquareText,
  Monitor,
  Smartphone,
  Vibrate,
  Volume2,
  WifiOff,
} from "lucide-react";
import { Robot, type RobotView } from "@/components/robot/Robot";
import { RobotFace, type RobotMood } from "@/components/robot/RobotFace";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { chirp, playMoodChirp } from "@/lib/sound";

const STUDIO_MOODS: Array<{ id: RobotMood; label: string }> = [
  { id: "idle", label: "Idle" },
  { id: "happy", label: "Happy" },
  { id: "love", label: "Purr" },
  { id: "sleepy", label: "Sleepy" },
  { id: "dizzy", label: "Dizzy" },
  { id: "angry", label: "Grumpy" },
  { id: "wink", label: "Wink" },
];

const STUDIO_VIEWS: Array<{ id: RobotView; label: string }> = [
  { id: "face", label: "Face" },
  { id: "clock", label: "Clock" },
  { id: "weather", label: "Weather" },
];

export default function FeaturesPage() {
  const [studioMood, setStudioMood] = React.useState<RobotMood>("idle");
  const [studioView, setStudioView] = React.useState<RobotView>("face");
  const [studioSound, setStudioSound] = React.useState(true);
  const [touchMood, setTouchMood] = React.useState<RobotMood>("idle");
  const [shaken, setShaken] = React.useState(false);
  const [vibrating, setVibrating] = React.useState(false);
  const [speechText, setSpeechText] = React.useState("Time for a coffee break!");
  const [spoken, setSpoken] = React.useState("Ready to speak from phone");
  const [offlineSim, setOfflineSim] = React.useState(false);
  const [focusSec, setFocusSec] = React.useState(25 * 60);
  const [timerOn, setTimerOn] = React.useState(false);

  React.useEffect(() => {
    if (!timerOn) return;
    const id = setInterval(() => {
      setFocusSec((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerOn]);

  const mins = String(Math.floor(focusSec / 60)).padStart(2, "0");
  const secs = String(focusSec % 60).padStart(2, "0");

  return (
    <div className="mx-auto max-w-[1120px] px-4 sm:px-5 pt-24 sm:pt-28 pb-16">
      <Badge variant="mint" className="mb-3">
        All 9 Capabilities
      </Badge>
      <h1 className="font-heading text-3xl font-bold text-orox-text sm:text-5xl">
        Interactive feature demos
      </h1>
      <p className="mt-3 max-w-2xl text-base text-orox-muted">
        Try out each of ORoX&apos;s 9 core features below—from touch and shake
        reactions to phone-to-robot speech and offline autonomy.
      </p>

      {/* Interactive Mood & View Studio (moved from Hero) */}
      <Card className="mt-8 flex flex-col items-center gap-6 p-6 sm:p-8 text-center">
        <Robot
          mood={studioMood}
          view={studioView}
          size="md"
          interactive
          soundEnabled={studioSound}
          onMoodChange={setStudioMood}
        />
        <div className="flex flex-wrap justify-center gap-[6px] p-[6px] rounded-[20px] border border-[rgba(255,255,255,0.09)] bg-[rgba(255,255,255,0.025)]">
          {STUDIO_MOODS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setStudioMood(m.id);
                chirp(400 + Math.random() * 400, 0.12, "sine", studioSound);
              }}
              className={`px-[12px] py-[7px] rounded-[12px] text-[13px] transition-colors cursor-pointer ${
                studioMood === m.id
                  ? "bg-[#F3F3F0] text-[#0A0A0B]"
                  : "text-[#8B8B92] hover:text-[#F3F3F0]"
              }`}
            >
              {m.label}
            </button>
          ))}
          <i className="hidden sm:block w-[1px] bg-[rgba(255,255,255,0.09)] my-[4px] mx-[4px]" />
          {STUDIO_VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => {
                setStudioView(v.id);
                chirp(500, 0.12, "sine", studioSound);
              }}
              className={`px-[12px] py-[7px] rounded-[12px] text-[13px] transition-colors cursor-pointer ${
                studioView === v.id
                  ? "bg-[#F3F3F0] text-[#0A0A0B]"
                  : "text-[#8B8B92] hover:text-[#F3F3F0]"
              }`}
            >
              {v.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              const next = !studioSound;
              setStudioSound(next);
              chirp(500, 0.12, "sine", next);
            }}
            className="px-[12px] py-[7px] rounded-[12px] text-[13px] text-[#8B8B92] hover:text-[#F3F3F0] cursor-pointer"
          >
            {studioSound ? "Sound on" : "Sound off"}
          </button>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-wider text-orox-muted">
          Tap · hold · drag &amp; shake the robot
        </p>
      </Card>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* 1. Touch */}
        <Card className="flex flex-col justify-between gap-4">
          <div>
            <Hand className="mb-3 h-6 w-6 text-[#26E0C7]" />
            <CardTitle>1. Touch reactions</CardTitle>
            <CardDescription className="mt-1.5">
              Tap ORoX&apos;s face to trigger affectionate and happy expressions.
            </CardDescription>
          </div>
          <div className="flex flex-col items-center gap-3 pt-2">
            <RobotFace
              mood={touchMood}
              size="sm"
              onClick={() =>
                setTouchMood((m) => (m === "love" ? "happy" : "love"))
              }
            />
            <span className="text-xs text-orox-muted">
              Click face: {touchMood}
            </span>
          </div>
        </Card>

        {/* 2. Shake & Movement */}
        <Card className="flex flex-col justify-between gap-4">
          <div>
            <Smartphone className="mb-3 h-6 w-6 text-[#6C7BFF]" />
            <CardTitle>2. Shake &amp; movement</CardTitle>
            <CardDescription className="mt-1.5">
              Built-in motion sensing turns shakes into dizzy animations.
            </CardDescription>
          </div>
          <div className="flex flex-col items-center gap-3 pt-2">
            <motion.div
              animate={shaken ? { x: [-8, 8, -6, 6, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <RobotFace mood={shaken ? "dizzy" : "idle"} size="sm" />
            </motion.div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setShaken(true);
                setTimeout(() => setShaken(false), 1200);
              }}
            >
              Simulate shake
            </Button>
          </div>
        </Card>

        {/* 3. 1.3" RGB Display */}
        <Card className="flex flex-col justify-between gap-4">
          <div>
            <Monitor className="mb-3 h-6 w-6 text-[#FF6BD6]" />
            <CardTitle>3. 1.3&quot; RGB display</CardTitle>
            <CardDescription className="mt-1.5">
              Bright, high-contrast square display built for expressive eyes.
            </CardDescription>
          </div>
          <div className="flex flex-col items-center gap-3 pt-2">
            <RobotFace mood="happy" size="sm" showBody={false} />
            <span className="text-xs text-orox-muted">
              1.3-inch RGB screen preview
            </span>
          </div>
        </Card>

        {/* 4. Sound */}
        <Card className="flex flex-col justify-between gap-4">
          <div>
            <Volume2 className="mb-3 h-6 w-6 text-[#26E0C7]" />
            <CardTitle>4. Plays sounds</CardTitle>
            <CardDescription className="mt-1.5">
              Chirp alerts and playful sound effects match every mood.
            </CardDescription>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => playMoodChirp("happy")}
            >
              Happy chirp
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => playMoodChirp("love")}
            >
              Love chime
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => playMoodChirp("angry")}
            >
              Grumpy buzz
            </Button>
          </div>
        </Card>

        {/* 5. Haptic Vibration */}
        <Card className="flex flex-col justify-between gap-4">
          <div>
            <Vibrate className="mb-3 h-6 w-6 text-[#6C7BFF]" />
            <CardTitle>5. Haptic vibration</CardTitle>
            <CardDescription className="mt-1.5">
              Gentle purrs when happy and tactile buzzes for desk alerts.
            </CardDescription>
          </div>
          <div className="flex flex-col items-center gap-3 pt-2">
            <motion.div
              animate={
                vibrating
                  ? { x: [-2, 2, -2, 2, 0], y: [1, -1, 1, -1, 0] }
                  : { x: 0, y: 0 }
              }
              transition={{ repeat: vibrating ? 4 : 0, duration: 0.1 }}
              className="rounded-xl border border-orox-border bg-orox-bg px-4 py-2 text-xs text-orox-muted"
            >
              {vibrating ? "Haptic pulse active" : "Haptic motor idle"}
            </motion.div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setVibrating(true);
                setTimeout(() => setVibrating(false), 600);
              }}
            >
              Test vibration
            </Button>
          </div>
        </Card>

        {/* 6. Time & Weather */}
        <Card className="flex flex-col justify-between gap-4">
          <div>
            <CloudSun className="mb-3 h-6 w-6 text-[#FF6BD6]" />
            <CardTitle>6. Time &amp; weather</CardTitle>
            <CardDescription className="mt-1.5">
              Glanceable clock and live weather right on your desk.
            </CardDescription>
          </div>
          <div className="rounded-xl border border-orox-border bg-orox-bg p-4 text-center">
            <div className="font-heading text-2xl font-bold text-orox-text">
              10:42
            </div>
            <div className="mt-1 text-xs text-orox-muted">
              24°C · Clear Desk Weather
            </div>
          </div>
        </Card>

        {/* 7. Speaks your words */}
        <Card className="flex flex-col justify-between gap-4">
          <div>
            <MessageSquareText className="mb-3 h-6 w-6 text-[#26E0C7]" />
            <CardTitle>7. Speaks your words</CardTitle>
            <CardDescription className="mt-1.5">
              Type a phrase in the phone app and ORoX speaks it (v1; voice
              upgrade planned later).
            </CardDescription>
          </div>
          <div className="space-y-2 pt-2">
            <Input
              value={speechText}
              onChange={(e) => setSpeechText(e.target.value)}
              aria-label="Message for ORoX to speak"
            />
            <Button
              size="sm"
              className="w-full"
              onClick={() => {
                playMoodChirp("happy");
                setSpoken(`ORoX says: "${speechText}"`);
              }}
            >
              Send to ORoX
            </Button>
            <p className="text-xs text-[#26E0C7]">{spoken}</p>
          </div>
        </Card>

        {/* 8. Online & Offline Modes */}
        <Card className="flex flex-col justify-between gap-4">
          <div>
            <WifiOff className="mb-3 h-6 w-6 text-[#6C7BFF]" />
            <CardTitle>8. Online &amp; offline modes</CardTitle>
            <CardDescription className="mt-1.5">
              Core emotions, touch, haptics, and timers keep working without
              internet.
            </CardDescription>
          </div>
          <div className="space-y-3 pt-2">
            <div className="rounded-xl border border-orox-border bg-orox-bg p-3 text-xs text-orox-muted">
              Mode:{" "}
              <span className="font-semibold text-[#26E0C7]">
                {offlineSim ? "Offline (Local Autonomy)" : "Online (Synced)"}
              </span>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setOfflineSim((v) => !v)}
            >
              Toggle {offlineSim ? "Online" : "Offline"}
            </Button>
          </div>
        </Card>

        {/* 9. Daily Assistant */}
        <Card className="flex flex-col justify-between gap-4">
          <div>
            <BellRing className="mb-3 h-6 w-6 text-[#FF6BD6]" />
            <CardTitle>9. Daily assistant</CardTitle>
            <CardDescription className="mt-1.5">
              Focus timers, gentle desk nudges, and companion phone app control.
            </CardDescription>
          </div>
          <div className="space-y-3 pt-2 text-center">
            <div className="font-heading text-2xl font-bold text-orox-text">
              {mins}:{secs}
            </div>
            <div className="flex justify-center gap-2">
              <Button size="sm" onClick={() => setTimerOn((v) => !v)}>
                {timerOn ? "Pause" : "Start Focus"}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setTimerOn(false);
                  setFocusSec(25 * 60);
                }}
              >
                Reset
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
