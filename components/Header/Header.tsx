import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header} role="banner">
      <div className={styles.inner}>
        <Link
          href="/"
          className={styles.logo}
          aria-label="Valtech – Go to homepage"
        >
          Valtech{" "}
          <span className={styles.star} aria-hidden="true">
            ✳
          </span>
        </Link>
      </div>
    </header>
  );
}
