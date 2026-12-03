/*
From Uiverse.io by andrew-manzyk - https://uiverse.io/andrew-manzyk/ancient-turtle-91
MIT License, Copyright (c) andrew-manzyk (Andrew Manzyk)
*/

"use client";

import * as React from "react";
import styles from "./StrokeCheckbox.module.css";
import { cn } from "@/lib/utils";

export interface StrokeCheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  size?: string;
  color?: string;
  className?: string;
  labelClassName?: string;
}

export function StrokeCheckbox({
  label,
  checked,
  onChange,
  size,
  color,
  className,
  labelClassName,
}: StrokeCheckboxProps) {
  const style = {
    ...(size ? { "--checkbox-size": size } : {}),
    ...(color ? { "--checkbox-color": color } : {}),
  } as React.CSSProperties;

  return (
    <label style={style} className={cn(styles.checkbox, className)}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <div className={styles.checkmark}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <g
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect
              x="1.5"
              y="1.5"
              width="21"
              height="21"
              rx="5"
              ry="5"
              strokeWidth="3"
            />
            <polyline points="7 10 12 16 22 2" strokeWidth="4" />
          </g>
        </svg>
        <span className={labelClassName}>{label}</span>
      </div>
    </label>
  );
}
