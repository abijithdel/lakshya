import Button from "@/components/common/Button";
import PackagesCatalog from "@/components/packages/PackagesCatalog";
import styles from "./page.module.css";

export const metadata = {
  title: "Tour Packages | Lakshya Travels",
  description:
    "Explore curated Kerala and All-India tour packages starting from Kozhikode with Lakshya Travels.",
};

export default function PackagesPage() {
  return (
    <main className={styles.page}>
      <section className={styles.heroBanner} aria-labelledby="packages-page-title">
        <div className={styles.container}>
          <div className={styles.heroHeader}>
            <span className={styles.eyebrow}>Curated Journeys</span>
            <h1 id="packages-page-title" className={styles.title}>
              Explore Our{" "}
              <span className={styles.titleAccent}>Travel Packages</span>
            </h1>
            <p className={styles.subtitle}>
              Discover handcrafted holidays across Kerala&apos;s misty hills,
              tranquil backwaters, and iconic destinations across India—departing
              from Kozhikode in comfort.
            </p>
          </div>
        </div>
      </section>

      <PackagesCatalog />

      <section className={styles.ctaSection} aria-labelledby="custom-trip-title">
        <div className={styles.container}>
          <div className={styles.ctaCard}>
            <div className={styles.ctaContent}>
              <span className={styles.ctaEyebrow}>Tailored Itineraries</span>
              <h2 id="custom-trip-title" className={styles.ctaTitle}>
                Planning a Family, College, or Group Tour?
              </h2>
              <p className={styles.ctaDescription}>
                Tell us your dates, group size, and dream destinations—our
                Kozhikode team will craft a custom itinerary with the right
                coach and stays.
              </p>
            </div>

            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className={styles.ctaButton}
            >
              Plan a Custom Trip
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
