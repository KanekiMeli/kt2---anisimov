import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <Image
        src="/images/hero.jpg"
        alt="Wind turbines across rolling green hills"
        fill
        priority
        sizes="100vw"
        className={styles.background}
      />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.inner}>
        <h1 className={styles.wordmark}>SOLTERA</h1>

        <div className={styles.content}>
          <div className={styles.copy}>
            <p className={styles.tagline}>
              Wind energy is more than a trend. It helps reduce operational
              costs, cut carbon emissions, and secure long-term savings.
            </p>

            <h2 className={styles.headline}>
              <span>Power your</span>{" "}
              <span className={styles.headlineRow}>
                <span>Farm smartly</span>
                <span className={styles.headlineMark} aria-hidden="true">
                  <svg
                    className={styles.headlineIcon}
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h2>

            <Link href="#contact" className={styles.cta}>
              <span>Get in touch</span>
              <span className={styles.ctaArrow} aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>

          <div className={styles.cards}>
            <article className={`${styles.card} ${styles.expertCard}`}>
              <div className={styles.expertPhoto}>
                <Image
                  src="/images/engineer.jpg"
                  alt="Engineer reviewing project data on a computer"
                  fill
                  sizes="(max-width: 768px) 40vw, 10rem"
                  className={styles.expertImage}
                />
              </div>
              <div className={styles.expertText}>
                <p className={styles.expertTitle}>Field-tested by experts</p>
                <p className={styles.expertSub}>Trusted by 1.5M+ farmers</p>
              </div>
            </article>

            <article className={`${styles.card} ${styles.yearsCard}`}>
              <p className={styles.cardValue}>10+</p>
              <p className={styles.cardTitle}>Years</p>
              <p className={styles.cardText}>
                A decade of expertise in efficient wind farm setup.
              </p>
            </article>

            <article className={`${styles.card} ${styles.unitsCard}`}>
              <p className={styles.cardValue}>1.5M+</p>
              <p className={styles.cardTitle}>Wind units</p>
              <p className={styles.cardText}>
                Farmers trust us to power their operations sustainably.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
