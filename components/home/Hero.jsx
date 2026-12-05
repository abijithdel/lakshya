import Image from "next/image";
import Button from "@/components/common/Button";
import styles from "@/app/page.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroMedia}>
        <Image
          src="/hero.jpeg"
          alt="Lakshya Travels luxury coach on a scenic road"
          fill
          preload
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} aria-hidden="true" />
      </div>

      <div className={styles.heroContainer}>
        <div className={styles.heroContent}>
          <h1 id="hero-title" className={styles.heroTitle}>
            Your Journey,{" "}
            <span className={styles.heroTitleAccent}>Our Lakshya</span>
          </h1>

          <p className={styles.heroDescription}>
            Discover beautiful destinations, explore new experiences, and create
            unforgettable memories. From Kerala&apos;s scenic landscapes to
            incredible destinations across India, let us make every journey
            special.
          </p>

          <div className={styles.heroActions}>
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className={styles.heroButton}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
