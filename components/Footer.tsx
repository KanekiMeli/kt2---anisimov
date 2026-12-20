import Link from "next/link";
import styles from "./Footer.module.css";

const siteLinks = [
  { href: "#home", label: "Home" },
  { href: "#benefits", label: "Benefits" },
  { href: "#features", label: "Features" },
  { href: "#contact", label: "Contact us" },
];

const socialLinks = [
  { href: "https://www.instagram.com/", label: "Instagram" },
  { href: "https://www.linkedin.com/", label: "LinkedIn" },
  { href: "https://www.youtube.com/", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.contact}>
          <p className={styles.kicker}>Ready when you are</p>
          <a
            href="mailto:hello@soltera.energy"
            className={styles.contactLink}
            aria-label="Get in touch — email Soltera"
          >
            <span className={styles.contactHeading}>Get in touch</span>
            <span className={styles.contactArrow} aria-hidden="true">
              ↗
            </span>
          </a>
        </div>

        <div className={styles.grid}>
          <div className={styles.brandCol}>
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
              <span>SOLTERA</span>
            </Link>
            <p className={styles.brandText}>
              Smart wind power for modern farms — reduce costs, gain
              independence, and secure long-term savings.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className={styles.colTitle}>Site</h3>
            <ul className={styles.linkList}>
              {siteLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className={styles.colTitle}>Socials</h3>
            <ul className={styles.linkList}>
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={styles.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>Contact</h3>
            <address className={styles.address}>
              <a href="mailto:hello@soltera.energy">hello@soltera.energy</a>
              <a href="tel:+15550142288">+1 (555) 014-2288</a>
              <span>Des Moines, IA</span>
            </address>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 Soltera Wind. All rights reserved.</p>
          <p>Wind energy, engineered smartly.</p>
        </div>
      </div>
    </footer>
  );
}
