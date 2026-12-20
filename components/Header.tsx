import Link from "next/link";
import styles from "./Header.module.css";

const navigation = [
  { href: "#home", label: "Home" },
  { href: "#benefits", label: "Benefits" },
  { href: "#features", label: "Features" },
  { href: "#contact", label: "Contact us" },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="#home" className={styles.brand} aria-label="SOLTERA — Home">
          <svg
            className={styles.brandMark}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.navLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link href="#contact" className={styles.cta}>
            <span>Get in touch</span>
            <span className={styles.ctaArrow} aria-hidden="true">
              ↗
            </span>
          </Link>

          <details className={styles.menu}>
            <summary className={styles.menuToggle}>
              <span className={styles.menuBars} aria-hidden="true">
                <span />
                <span />
              </span>
              <span>Menu</span>
            </summary>
            <nav className={styles.menuPanel} aria-label="Mobile navigation">
              <ul className={styles.menuList}>
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={styles.menuLink}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
