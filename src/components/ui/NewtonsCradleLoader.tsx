/*
From Uiverse.io by dovatgabriel - https://uiverse.io/dovatgabriel/jolly-kangaroo-36
MIT License, Copyright (c) dovatgabriel (Gabriel)
*/

import * as React from "react";
import styles from "./NewtonsCradleLoader.module.css";
import { cn } from "@/lib/utils";

export interface NewtonsCradleLoaderProps {
  size?: number | string;
  color?: string;
  speed?: string;
  className?: string;
  label?: string;
}

export function NewtonsCradleLoader({
  size,
  color,
  speed,
  className,
  label = "Loading",
}: NewtonsCradleLoaderProps) {
  const style = {
    ...(size !== undefined
      ? { "--uib-size": typeof size === "number" ? `${size}px` : size }
      : {}),
    ...(color !== undefined ? { "--uib-color": color } : {}),
    ...(speed !== undefined ? { "--uib-speed": speed } : {}),
  } as React.CSSProperties;

  return (
    <div
      role="status"
      aria-label={label}
      style={style}
      className={cn(styles.newtonsCradle, className)}
    >
      <div className={styles.dot} />
      <div className={styles.dot} />
      <div className={styles.dot} />
      <div className={styles.dot} />
    </div>
  );
}
