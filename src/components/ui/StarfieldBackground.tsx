/*
From Uiverse.io by amir_6539 - https://uiverse.io/amir_6539/red-duck-82
MIT License, Copyright (c) amir_6539 (Amir_Code_09)
*/

import styles from "./StarfieldBackground.module.css";

export function StarfieldBackground() {
  return (
    <div aria-hidden="true" className={styles.starfieldContainer}>
      <div className={styles.starsSmall} />
      <div className={styles.starsMedium} />
      <div className={styles.starsLarge} />
    </div>
  );
}
