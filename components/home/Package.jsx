import Button from "@/components/common/Button";
import PackageCard from "@/components/common/PackageCard";
import styles from "@/app/page.module.css";

const PACKAGE_IMAGE =
  "https://internationalyouthclub.org/wp-content/uploads/2025/07/3-Night-4-Days-Kerala-Tour.jpg";

const TRAVEL_PACKAGES = [
  {
    id: "munnar-misty-escape",
    title: "Munnar Misty Hills Escape",
    price: 8999,
    priceUnit: "/ person",
    badge: "3D / 2N",
    image: PACKAGE_IMAGE,
    href: "/contact",
  },
  {
    id: "alleppey-backwater-bliss",
    title: "Alleppey Backwater Bliss",
    price: 7499,
    priceUnit: "/ person",
    badge: "2D / 1N",
    image: PACKAGE_IMAGE,
    href: "/contact",
  },
  {
    id: "wayanad-rainforest-retreat",
    title: "Wayanad Rainforest Retreat",
    price: 9499,
    priceUnit: "/ person",
    badge: "3D / 2N",
    image: PACKAGE_IMAGE,
    href: "/contact",
  },
  {
    id: "kochi-munnar-thekkady",
    title: "Kochi, Munnar & Thekkady",
    price: 15999,
    priceUnit: "/ person",
    badge: "5D / 4N",
    image: PACKAGE_IMAGE,
    href: "/contact",
  },
  {
    id: "kovalam-kanyakumari",
    title: "Kovalam & Kanyakumari Coast",
    price: 11999,
    priceUnit: "/ person",
    badge: "4D / 3N",
    image: PACKAGE_IMAGE,
    href: "/contact",
  },
  {
    id: "complete-kerala-grand",
    title: "Complete Kerala Grand Tour",
    price: 19999,
    priceUnit: "/ person",
    badge: "6D / 5N",
    image: PACKAGE_IMAGE,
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
              price={pkg.price}
              priceUnit={pkg.priceUnit}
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
