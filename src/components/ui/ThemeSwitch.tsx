/*
From Uiverse.io by Galahhad - https://uiverse.io/Galahhad/silent-robin-40
MIT License, Copyright (c) Galahhad (Galahad)
*/

"use client";

import * as React from "react";
import { useAppContext } from "@/components/providers/AppProviders";
import styles from "./ThemeSwitch.module.css";

export function ThemeSwitch() {
  const { theme, toggleTheme } = useAppContext();
  const isDark = theme === "dark";

  return (
    <label
      className={styles.bb8Toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Dark theme" : "Light theme"}
    >
      <input
        type="checkbox"
        className={styles.bb8Checkbox}
        checked={isDark}
        onChange={toggleTheme}
      />
      <div className={styles.bb8Container}>
        <div className={styles.bb8Scenery}>
          <div className={styles.bb8Star} />
          <div className={styles.bb8Star} />
          <div className={styles.bb8Star} />
          <div className={styles.bb8Star} />
          <div className={styles.bb8Star} />
          <div className={styles.bb8Star} />
          <div className={styles.bb8Star} />
          <div className={styles.tatto1} />
          <div className={styles.tatto2} />
          <div className={styles.gomrassen} />
          <div className={styles.hermes} />
          <div className={styles.chenini} />
          <div className={styles.bb8Cloud} />
          <div className={styles.bb8Cloud} />
          <div className={styles.bb8Cloud} />
        </div>
        <div className={styles.bb8Droid}>
          <div className={styles.bb8HeadContainer}>
            <div className={styles.bb8Antenna} />
            <div className={styles.bb8Antenna} />
            <div className={styles.bb8Head} />
          </div>
          <div className={styles.bb8Body} />
        </div>
        <div className={styles.artificialHidden}>
          <div className={styles.bb8Shadow} />
        </div>
      </div>
    </label>
  );
}
