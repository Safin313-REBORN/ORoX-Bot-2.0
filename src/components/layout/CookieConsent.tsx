"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n";

export function CookieConsent() {
  const { t } = useT();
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
      className="fixed bottom-20 left-4 right-4 z-50 max-w-xl rounded-2xl border border-orox-border bg-orox-card/95 p-4 shadow-xl backdrop-blur-md sm:bottom-5 sm:left-6 sm:right-auto"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-orox-muted">
          {t.cookie.text}{" "}
          <Link href="/cookies" className="text-orox-accent underline">
            {t.cookie.noticeLink}
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleChoice("essential")}
          >
            {t.cookie.essentialOnly}
          </Button>
          <Button size="sm" onClick={() => handleChoice("accepted")}>
            {t.cookie.accept}
          </Button>
        </div>
      </div>
    </aside>
  );
}
