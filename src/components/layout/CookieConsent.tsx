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
      className="fixed bottom-3 left-3 right-[98px] z-[75] max-w-xl rounded-2xl border border-[rgba(255,255,255,0.14)] bg-[#121214] px-3 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.65)] sm:bottom-5 sm:left-6 sm:right-auto sm:p-4"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <p className="text-[11px] sm:text-xs leading-snug sm:leading-relaxed text-orox-muted">
          {t.cookie.text}{" "}
          <Link href="/cookies" className="text-orox-accent underline">
            {t.cookie.noticeLink}
          </Link>
        </p>
        <div className="flex shrink-0 gap-1.5 sm:gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleChoice("essential")}
            className="h-7 px-2.5 text-[11px] sm:h-9 sm:px-4 sm:text-xs"
          >
            {t.cookie.essentialOnly}
          </Button>
          <Button
            size="sm"
            onClick={() => handleChoice("accepted")}
            className="h-7 px-2.5 text-[11px] sm:h-9 sm:px-4 sm:text-xs"
          >
            {t.cookie.accept}
          </Button>
        </div>
      </div>
    </aside>
  );
}
