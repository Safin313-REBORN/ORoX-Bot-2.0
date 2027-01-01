import fs from "node:fs/promises";
import path from "node:path";
import { getDataDir } from "@/lib/data-dir";

export interface VisitorClick {
  label: string;
  path: string;
  at: string;
}

export interface VisitorAccountInfo {
  id?: string;
  name?: string;
  email?: string;
  provider?: string;
}

export interface VisitorSession {
  sessionId: string;
  startedAt: string;
  lastSeenAt: string;
  activeSeconds: number;
  isAccountUser: boolean;
  account: VisitorAccountInfo | null;
  currentPath: string;
  pagesVisited: string[];
  clicks: VisitorClick[];
  device: string;
}

export interface AnalyticsSummary {
  totalVisitors: number;
  activeNow: number;
  accountUsers: number;
  guestUsers: number;
  avgActiveSeconds: number;
  topClickedOptions: Array<{ label: string; count: number }>;
  sessions: VisitorSession[];
}

const SESSIONS_FILE = path.join(getDataDir(), "visitor-sessions.json");
const MAX_SESSIONS = 400;

export async function readVisitorSessions(): Promise<VisitorSession[]> {
  try {
    const raw = await fs.readFile(SESSIONS_FILE, "utf8");
    const parsed = JSON.parse(raw) as VisitorSession[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeVisitorSessions(sessions: VisitorSession[]): Promise<void> {
  await fs.mkdir(path.dirname(SESSIONS_FILE), { recursive: true });
  await fs.writeFile(
    SESSIONS_FILE,
    JSON.stringify(sessions.slice(0, MAX_SESSIONS), null, 2),
    "utf8"
  );
}

export async function recordVisitorEvent(input: {
  sessionId: string;
  eventType: "heartbeat" | "pageview" | "click";
  path: string;
  label?: string;
  activeDeltaSeconds?: number;
  account?: VisitorAccountInfo | null;
  device?: string;
}): Promise<void> {
  const now = new Date().toISOString();
  const sessions = await readVisitorSessions();
  const idx = sessions.findIndex((s) => s.sessionId === input.sessionId);

  const delta = Math.max(0, Math.min(60, Math.round(input.activeDeltaSeconds || 0)));
  const cleanPath = (input.path || "/").slice(0, 120);
  const cleanLabel = input.label ? input.label.trim().slice(0, 80) : "";

  if (idx === -1) {
    const newSession: VisitorSession = {
      sessionId: input.sessionId,
      startedAt: now,
      lastSeenAt: now,
      activeSeconds: delta,
      isAccountUser: Boolean(input.account && (input.account.email || input.account.name || input.account.id)),
      account: input.account || null,
      currentPath: cleanPath,
      pagesVisited: [cleanPath],
      clicks:
        input.eventType === "click" && cleanLabel
          ? [{ label: cleanLabel, path: cleanPath, at: now }]
          : [],
      device: input.device || "Desktop",
    };
    await writeVisitorSessions([newSession, ...sessions]);
    return;
  }

  const current = sessions[idx];
  const pagesVisited = current.pagesVisited.includes(cleanPath)
    ? current.pagesVisited
    : [...current.pagesVisited, cleanPath].slice(-20);

  const clicks =
    input.eventType === "click" && cleanLabel
      ? [{ label: cleanLabel, path: cleanPath, at: now }, ...current.clicks].slice(0, 30)
      : current.clicks;

  const hasAccount = Boolean(
    input.account && (input.account.email || input.account.name || input.account.id)
  );

  const updated: VisitorSession = {
    ...current,
    lastSeenAt: now,
    activeSeconds: current.activeSeconds + delta,
    isAccountUser: hasAccount || current.isAccountUser,
    account: hasAccount ? input.account! : current.account,
    currentPath: cleanPath,
    pagesVisited,
    clicks,
    device: input.device || current.device,
  };

  const next = [updated, ...sessions.filter((_, i) => i !== idx)];
  await writeVisitorSessions(next);
}

export function summarizeAnalytics(sessions: VisitorSession[]): AnalyticsSummary {
  const nowMs = Date.now();
  const activeNow = sessions.filter(
    (s) => nowMs - new Date(s.lastSeenAt).getTime() <= 2 * 60 * 1000
  ).length;
  const accountUsers = sessions.filter((s) => s.isAccountUser).length;
  const guestUsers = sessions.length - accountUsers;
  const totalSeconds = sessions.reduce((sum, s) => sum + (s.activeSeconds || 0), 0);
  const avgActiveSeconds =
    sessions.length > 0 ? Math.round(totalSeconds / sessions.length) : 0;

  const clickCounts = new Map<string, number>();
  for (const s of sessions) {
    for (const c of s.clicks) {
      clickCounts.set(c.label, (clickCounts.get(c.label) || 0) + 1);
    }
  }
  const topClickedOptions = Array.from(clickCounts.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  return {
    totalVisitors: sessions.length,
    activeNow,
    accountUsers,
    guestUsers,
    avgActiveSeconds,
    topClickedOptions,
    sessions,
  };
}
