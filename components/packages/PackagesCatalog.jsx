"use client";

import { useMemo, useState } from "react";
import PackageCard from "@/components/common/PackageCard";
import styles from "@/app/packages/page.module.css";

const CATEGORIES = [
  "All Packages",
  "Explore Kerala",
  "Honeymoon",
  "Family Tours",
];

const PACKAGES_LIST = [
  {
    id: "cultural-heritage",
    title: "Cultural Heritage",
    category: "Explore Kerala",
    badge: "5D / 4N",
    image: "/packages/cultural-heritage.jpg",
    href: "/contact",
  },
  {
    id: "elegant-beauty",
    title: "Elegant Beauty",
    category: "Explore Kerala",
    badge: "8D / 7N",
    image: "/packages/elegant-beauty.jpg",
    href: "/contact",
  },
  {
    id: "enchanting-beauty",
    title: "Enchanting Beauty",
    category: "Explore Kerala",
    badge: "7D / 6N",
    image: "/packages/enchanting-beauty.jpg",
    href: "/contact",
  },
  {
    id: "floating-heaven",
    title: "Floating Heaven",
    category: "Explore Kerala",
    badge: "6D / 5N",
    image: "/packages/floating-heaven.jpg",
    href: "/contact",
  },
  {
    id: "glory-of-green-lush",
    title: "Glory of Green Lush",
    category: "Explore Kerala",
    badge: "6D / 5N",
    image: "/packages/glory-of-green-lush.jpg",
    href: "/contact",
  },
  {
    id: "ravishing-kerala",
    title: "Ravishing Kerala",
    category: "Explore Kerala",
    badge: "5D / 4N",
    image: "/packages/ravishing-kerala.jpg",
    href: "/contact",
  },
  {
    id: "wonderful-holidays",
    title: "Wonderful Holidays",
    category: "Explore Kerala",
    badge: "9D / 8N",
    image: "/packages/wonderful-holidays.jpg",
    href: "/contact",
  },
  {
    id: "memorable-tour",
    title: "Memorable Tour",
    category: "Honeymoon",
    badge: "8D / 7N",
    image: "/packages/memorable-tour.jpg",
    href: "/contact",
  },
  {
    id: "mesmerising-in-kerala",
    title: "Mesmerising in Kerala",
    category: "Honeymoon",
    badge: "6D / 5N",
    image: "/packages/mesmerising-in-kerala.jpg",
    href: "/contact",
  },
  {
    id: "dream-vacation",
    title: "Dream Vacation",
    category: "Family Tours",
    badge: "6D / 5N",
    image: "/packages/dream-vacation.jpg",
    href: "/contact",
  },
  {
    id: "splendid-holidays",
    title: "Splendid Holidays",
    category: "Family Tours",
    badge: "10D / 9N",
    image: "/packages/splendid-holidays.jpg",
    href: "/contact",
  },
];

export default function PackagesCatalog() {
  const [activeCategory, setActiveCategory] = useState("All Packages");

  const filteredPackages = useMemo(() => {
    if (activeCategory === "All Packages") return PACKAGES_LIST;
    return PACKAGES_LIST.filter((pkg) => pkg.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className={styles.catalogSection} aria-label="Travel packages catalog">
      <div className={styles.container}>
        <div className={styles.filterBar}>
          <div className={styles.filterTabs} role="tablist" aria-label="Package categories">
            {CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`${styles.filterTab} ${
                    isActive ? styles.filterTabActive : ""
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className={styles.resultCount}>
            Showing <span>{filteredPackages.length}</span>{" "}
            {filteredPackages.length === 1 ? "package" : "packages"}
          </p>
        </div>

        <div className={styles.packagesGrid}>
          {filteredPackages.map((pkg) => (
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
