/*
From Uiverse.io by PriyanshuGupta28 - https://uiverse.io/PriyanshuGupta28/swift-chipmunk-76
MIT License, Copyright (c) PriyanshuGupta28 (Priyanshu Gupta)
*/

"use client";

import * as React from "react";
import styles from "./StarRating.module.css";

export interface StarRatingProps {
  value: number;
  onChange: (rating: number) => void;
  name?: string;
}

const STARS = [5, 4, 3, 2, 1] as const;

export function StarRating({
  value,
  onChange,
  name = "rating",
}: StarRatingProps) {
  const uid = React.useId();

  return (
    <div className={styles.ratingGroup} role="radiogroup" aria-label="Rating">
      {STARS.map((star) => {
        const inputId = `${uid}-star${star}`;
        return (
          <React.Fragment key={star}>
            <input
              value={star}
              name={`${name}-${uid}`}
              id={inputId}
              type="radio"
              checked={value === star}
              onChange={() => onChange(star)}
            />
            <label htmlFor={inputId} aria-label={`${star} stars`} />
          </React.Fragment>
        );
      })}
    </div>
  );
}
