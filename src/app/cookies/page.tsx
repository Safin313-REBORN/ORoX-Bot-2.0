import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Notice",
  description: "How ORoX uses essential storage and optional analytics.",
};

export default function CookiesPage() {
  return (
    <div className="mx-auto max-w-[780px] px-5 py-14 space-y-5 text-sm leading-relaxed text-orox-muted">
      <h1 className="font-heading text-3xl font-bold text-orox-text">
        Cookie Notice
      </h1>
      <p>
        ORoX uses minimal browser storage to remember your dark/light theme
        preference and your cookie consent choice. Optional analytics are only
        enabled in accordance with your preference.
      </p>
    </div>
  );
}
