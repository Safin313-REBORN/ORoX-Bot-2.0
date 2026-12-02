"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CookieConsent() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const consent = window.localStorage.getItem("orox-cookie-consent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: "accepted" | "essential") => {
    window.localStorage.setItem("orox-cookie-consent", choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-[20px] border border-orox-border bg-orox-card/95 p-4 shadow-2xl backdrop-blur-md sm:left-auto sm:right-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-orox-muted">
          We use essential cookies to keep ORoX working and optional analytics
          if you allow them.{" "}
          <Link href="/cookies" className="text-[#26E0C7] underline">
            Cookie notice
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleChoice("essential")}
          >
            Essential only
          </Button>
          <Button size="sm" onClick={() => handleChoice("accepted")}>
            Accept
          </Button>
        </div>
      </div>
    </aside>
  );
}
