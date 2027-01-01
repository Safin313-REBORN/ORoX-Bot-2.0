"use client";

import * as React from "react";

export function IntroCurtain() {
  const [removed, setRemoved] = React.useState(false);
  const [phase, setPhase] = React.useState<"eyes" | "logo" | "out">("eyes");

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      document.body.classList.add("go");
      setRemoved(true);
      return;
    }

    const tLogo = setTimeout(() => {
      setPhase("logo");
    }, 850);

    const tOut = setTimeout(() => {
      setPhase("out");
      document.body.classList.add("go");
    }, 2150);

    const tRemove = setTimeout(() => {
      setRemoved(true);
    }, 2950);

    return () => {
      clearTimeout(tLogo);
      clearTimeout(tOut);
      clearTimeout(tRemove);
    };
  }, []);

  if (removed) return null;

  return (
    <div id="intro" className={phase === "out" ? "out" : ""} aria-hidden="true">
      <div className={`ie ${phase !== "eyes" ? "ie-hide" : ""}`}>
        <i />
        <i />
      </div>

      <div className={`intro-logo ${phase === "logo" || phase === "out" ? "intro-logo-in" : ""}`}>
        <div className="intro-logo-glow" />
        <img
          src="/images/orox-logo-mark-dark.png"
          alt=""
          className="intro-logo-img"
        />
        <div className="intro-logo-shadow" />
      </div>
    </div>
  );
}
