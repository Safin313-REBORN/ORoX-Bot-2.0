/*
From Uiverse.io by preet_7613 - https://uiverse.io/preet_7613/new-cougar-63
MIT License, Copyright (c) preet_7613 (Preet)
*/

import styles from "./ErrorFaceCard.module.css";

export function ErrorFaceCard() {
  return (
    <div className={styles.faceContainer} aria-hidden="true">
      <svg className={styles.faceSvg} viewBox="0 0 320 380">
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="25"
        >
          <g className={styles.faceEyes} transform="translate(0,112.5)">
            <g transform="translate(15,0)">
              <polyline
                className={styles.faceEyeLid}
                points="37,0 0,120 75,120"
              />
              <polyline
                className={styles.facePupil}
                points="55,120 55,155"
                strokeDasharray="35 35"
              />
            </g>
            <g transform="translate(230,0)">
              <polyline
                className={styles.faceEyeLid}
                points="37,0 0,120 75,120"
              />
              <polyline
                className={styles.facePupil}
                points="55,120 55,155"
                strokeDasharray="35 35"
              />
            </g>
          </g>
          <rect
            className={styles.faceNose}
            x="132.5"
            y="112.5"
            width="55"
            height="155"
            rx="4"
            ry="4"
          />
          <g transform="translate(65,334)" strokeDasharray="102 102">
            <path
              className={styles.faceMouthLeft}
              d="M 0 30 C 0 30 40 0 95 0"
            />
            <path
              className={styles.faceMouthRight}
              d="M 95 0 C 150 0 190 30 190 30"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
