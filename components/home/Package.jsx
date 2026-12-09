import Button from "@/components/common/Button";
import PackageCard from "@/components/common/PackageCard";
import styles from "@/app/page.module.css";

const TRAVEL_PACKAGES = [
  {
    id: "cultural-heritage",
    title: "Cultural Heritage",
    badge: "5D / 4N",
    image: "/packages/cultural-heritage.jpg",
    href: "/contact",
  },
  {
    id: "elegant-beauty",
    title: "Elegant Beauty",
    badge: "8D / 7N",
    image: "/packages/elegant-beauty.jpg",
    href: "/contact",
  },
  {
    id: "enchanting-beauty",
    title: "Enchanting Beauty",
    badge: "7D / 6N",
    image: "/packages/enchanting-beauty.jpg",
    href: "/contact",
  },
  {
    id: "floating-heaven",
    title: "Floating Heaven",
    badge: "6D / 5N",
    image: "/packages/floating-heaven.jpg",
    href: "/contact",
  },
  {
    id: "glory-of-green-lush",
    title: "Glory of Green Lush",
    badge: "6D / 5N",
    image: "/packages/glory-of-green-lush.jpg",
    href: "/contact",
  },
  {
    id: "ravishing-kerala",
    title: "Ravishing Kerala",
    badge: "5D / 4N",
    image: "/packages/ravishing-kerala.jpg",
    href: "/contact",
  },
];

export default function Package() {
  return (
    <section className={styles.packages} aria-labelledby="packages-title">
      <div className={styles.packagesContainer}>
        <div className={styles.packagesHeader}>
          <div className={styles.packagesHeadingGroup}>
            <span className={styles.packagesEyebrow}>Curated Journeys</span>
            <h2 id="packages-title" className={styles.packagesTitle}>
              Popular Travel{" "}
              <span className={styles.packagesTitleAccent}>Packages</span>
            </h2>
            <p className={styles.packagesDescription}>
              Handcrafted itineraries across Kerala and India with comfortable
              coaches, scenic stays, and seamless planning.
            </p>
          </div>

          <Button
            href="/packages"
            variant="outline"
            size="md"
            className={styles.packagesHeaderButton}
          >
            View All Packages
          </Button>
        </div>

        <div className={styles.packagesGrid}>
          {TRAVEL_PACKAGES.map((pkg) => (
            <PackageCard
              key={pkg.id}
              image={pkg.image}
              alt={pkg.title}
              title={pkg.title}
              badge={pkg.badge}
              buttonText="Book Now"
              href={pkg.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
