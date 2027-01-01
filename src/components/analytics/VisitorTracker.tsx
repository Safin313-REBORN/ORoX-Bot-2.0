"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

interface AccountSummary {
  id?: string;
  name?: string;
  email?: string;
  provider?: string;
}

function getOrCreateSessionId(): string {
  try {
    const key = "orox_visitor_sid";
    const existing = window.sessionStorage.getItem(key);
    if (existing) return existing;
    const created = `vis_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
    window.sessionStorage.setItem(key, created);
    return created;
  } catch {
    return `vis_${Date.now().toString(36)}`;
  }
}

function extractClickLabel(target: EventTarget | null): string | null {
  if (!(target instanceof Element)) return null;
  const interactive = target.closest("button, a, [role='button']");
  if (!interactive) return null;
  const aria = interactive.getAttribute("aria-label")?.trim();
  const dataTrack = interactive.getAttribute("data-track")?.trim();
  const text = (interactive.textContent || "").replace(/\s+/g, " ").trim();
  const label = dataTrack || aria || text;
  if (!label || label.length > 60) {
    return label ? label.slice(0, 60) : null;
  }
  return label;
}

export function VisitorTracker() {
  const pathname = usePathname() || "/";
  const sessionIdRef = React.useRef<string>("");
  const accountRef = React.useRef<AccountSummary | null>(null);
  const lastActiveTickRef = React.useRef<number>(Date.now());

  const sendEvent = React.useCallback(
    async (
      eventType: "heartbeat" | "pageview" | "click",
      opts?: { label?: string; activeDeltaSeconds?: number }
    ) => {
      const sessionId = sessionIdRef.current || getOrCreateSessionId();
      sessionIdRef.current = sessionId;
      try {
        await fetch("/api/analytics", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({
            sessionId,
            eventType,
            path: window.location.pathname || pathname,
            label: opts?.label,
            activeDeltaSeconds: opts?.activeDeltaSeconds || 0,
            account: accountRef.current,
          }),
        });
      } catch {
        // Ignore silent telemetry error
      }
    },
    [pathname]
  );

  // Fetch account status so we know Account User vs Non-Account User
  const refreshAccountStatus = React.useCallback(async () => {
    try {
      const res = await fetch("/api/auth/session", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const acc = data.account || data.user;
        if (acc && (acc.id || acc.email || acc.name)) {
          accountRef.current = {
            id: acc.id,
            name: acc.name,
            email: acc.email,
            provider: acc.provider,
          };
        } else {
          accountRef.current = null;
        }
      }
    } catch {
      // Ignore
    }
  }, []);

  React.useEffect(() => {
    sessionIdRef.current = getOrCreateSessionId();
    lastActiveTickRef.current = Date.now();
    refreshAccountStatus().then(() => {
      sendEvent("pageview");
    });

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        const now = Date.now();
        const deltaSec = Math.round((now - lastActiveTickRef.current) / 1000);
        lastActiveTickRef.current = now;
        refreshAccountStatus();
        sendEvent("heartbeat", { activeDeltaSeconds: Math.min(15, Math.max(1, deltaSec)) });
      } else {
        lastActiveTickRef.current = Date.now();
      }
    }, 10_000);

    const onClick = (e: MouseEvent) => {
      const label = extractClickLabel(e.target);
      if (label) {
        sendEvent("click", { label });
      }
    };

    document.addEventListener("click", onClick, { capture: true });

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, [refreshAccountStatus, sendEvent]);

  // Track route changes
  React.useEffect(() => {
    if (sessionIdRef.current) {
      sendEvent("pageview");
    }
  }, [pathname, sendEvent]);

  return null;
}
