import { recursive } from "@/lib/fonts";
import { Desktop } from "./Desktop";
import styles from "./macchiato.module.css";

// Evaluated at build time: "presente" advances on each deploy.
const BUILD_DATE = new Date();
const NOW_MONTH = BUILD_DATE.getFullYear() * 12 + BUILD_DATE.getMonth();

export default function HomePage() {
  return (
    <div className={`${styles.page} ${recursive.variable}`}>
      <Desktop nowMonth={NOW_MONTH} />
    </div>
  );
}
