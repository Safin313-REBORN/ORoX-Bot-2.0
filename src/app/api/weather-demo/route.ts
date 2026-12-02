import { NextResponse } from "next/server";

export async function GET() {
  const now = new Date();
  const time = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return NextResponse.json({
    time,
    temperatureC: 24,
    condition: "Partly Sunny",
    city: "Desk Mode",
    mood: "Happy",
    sampleSpeech: "Hello team, meeting in 5.",
    focusTimer: "25:00",
  });
}
