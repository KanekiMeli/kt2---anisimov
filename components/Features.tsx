import Image from "next/image";
import Link from "next/link";
import styles from "./Features.module.css";

const stats = [
  {
    value: "5MW",
    label: "Capacity",
    description:
      "Supports demanding operations with powerful energy output over time.",
    image: "/images/turbine-sunset.jpg",
    alt: "Wind turbines on a field at sunset",
    position: "center",
  },
  {
    value: "30%",
    label: "Cost reduction",
    description:
      "Average savings after switching to wind energy solutions over time worldwide with minimal maintenance.",
    image: "/images/hero.jpg",
    alt: "Wind turbines on green hills under a cloudy sky",
    position: "center 75%",
  },
];

export default function Features() {
  return (
    <>
      <section id="benefits" className={styles.benefits}>
        <div className={styles.container}>
          <div className={styles.benefitsLayout}>
            <p className={styles.label}>
              The benefits
              <br />
              of wind power
            </p>

            <div className={styles.benefitsCopy}>
              <h2 className={styles.benefitsHeading}>
                Choose us to reduce operational costs and gain energy
                independence. Trust a partner that can deliver reliable,
                high-performance solutions.
              </h2>
              <p className={styles.benefitsText}>
                Wind energy is a long-term investment that increases efficiency
                and stability while supporting growth. With Soltera, you get
                systems designed for durability, seamless integration, and
                consistent performance in real conditions.
              </p>
              <Link href="#contact" className={styles.cta}>
                <span>Get in touch</span>
                <span className={styles.ctaArrow} aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>
          </div>

          <div className={styles.stats}>
            {stats.map((item) => (
              <article key={item.value} className={styles.statCard}>
                <div className={styles.statImage}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 24vw"
                    className={styles.statImageCover}
                    style={{ objectPosition: item.position }}
                  />
                </div>
                <div className={styles.statBody}>
                  <p className={styles.statValue}>{item.value}</p>
                  <p className={styles.statLabel}>{item.label}</p>
                  <p className={styles.statText}>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className={styles.performance}>
        <div className={styles.container}>
          <p className={styles.label}>Engineered for performance</p>

          <h2 className={styles.performanceHeading}>
            Reduce external reliance and secure stable energy. Our solutions
            deliver field-tested durability, efficiency, and long-term
            performance worldwide at scale.
          </h2>

          <div className={styles.performanceAction}>
            <Link href="#contact" className={styles.cta}>
              <span>Get in touch</span>
              <span className={styles.ctaArrow} aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>

          <div className={styles.performanceGrid}>
            <div className={styles.featureGrid}>
              <article className={styles.featureCard}>
                <span className={styles.featureIcon}>01</span>
                <h3 className={styles.featureTitle}>Durability</h3>
                <p className={styles.featureText}>
                  Reliable wind turbines designed to deliver stable and
                  consistent performance across diverse environments and
                  conditions.
                </p>
              </article>

              <article className={styles.featureCard}>
                <span className={styles.featureIcon}>02</span>
                <h3 className={styles.featureTitle}>Reliable tech</h3>
                <p className={styles.featureText}>
                  Smart control systems ensure efficient generation and
                  long-term operational stability in real conditions for
                  businesses.
                </p>
              </article>
            </div>

            <figure className={styles.visual}>
              <Image
                src="/images/turbine-sunset.jpg"
                alt="A wind turbine on a field at sunset"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={styles.visualImage}
              />
              <figcaption className={styles.visualCaption}>
                <p>
                  “Innovation and stability in every turbine we build to power
                  your farm’s business.”
                </p>
                <p className={styles.visualMeta}>
                  <span>01</span>
                  <span>Our promise</span>
                  <span>06</span>
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
