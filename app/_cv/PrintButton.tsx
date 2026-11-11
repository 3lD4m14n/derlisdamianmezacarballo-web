"use client";

import styles from "./cv.module.css";

export function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" className={styles.printButton} onClick={() => window.print()}>
      {label}
    </button>
  );
}
