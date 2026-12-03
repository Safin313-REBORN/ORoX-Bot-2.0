"use client";

import * as React from "react";

export function IntroCurtain() {
  const [removed, setRemoved] = React.useState(false);
  const [out, setOut] = React.useState(false);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      document.body.classList.add("go");
      setRemoved(true);
      return;
    }

    const t1 = setTimeout(() => {
      setOut(true);
      document.body.classList.add("go");
    }, 1500);
    const t2 = setTimeout(() => {
      setRemoved(true);
    }, 2500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (removed) return null;

  return (
    <div id="intro" className={out ? "out" : ""} aria-hidden="true">
      <div className="ie">
        <i />
        <i />
      </div>
    </div>
  );
}
