"use client";

import { useMemo, useState } from "react";
import PackageCard from "@/components/common/PackageCard";
import styles from "@/app/packages/page.module.css";

const PACKAGE_IMAGE =
  "https://internationalyouthclub.org/wp-content/uploads/2025/07/3-Night-4-Days-Kerala-Tour.jpg";

const CATEGORIES = [
  "All Packages",
  "Hill Stations",
  "Backwaters",
  "Coastal & Heritage",
  "South & All India",
];

const PACKAGES_LIST = [
  {
    id: "munnar-misty-escape",
    title: "Munnar Misty Hills Escape",
    category: "Hill Stations",
    price: 8999,
    priceUnit: "/ person",
    badge: "3D / 2N",
    image: PACKAGE_IMAGE,
    href: "/contact",
  },
  {
    id: "alleppey-backwater-bliss",
    title: "Alleppey Backwater Bliss",
    category: "Backwaters",
    price: 7499,
    priceUnit: "/ person",
    badge: "2D / 1N",
    image: PACKAGE_IMAGE,
    href: "/contact",
  },
  {
    id: "wayanad-rainforest-retreat",
    title: "Wayanad Rainforest Retreat",
    category: "Hill Stations",
    price: 9499,
    priceUnit: "/ person",
    badge: "3D / 2N",
    image: PACKAGE_IMAGE,
    href: "/contact",
  },
  {
    id: "kochi-munnar-thekkady",
    title: "Kochi, Munnar & Thekkady",
    category: "Hill Stations",
    price: 15999,
    priceUnit: "/ person",
    badge: "5D / 4N",
    image: PACKAGE_IMAGE,
    href: "/contact",
  },
  {
    id: "kovalam-kanyakumari",
    title: "Kovalam & Kanyakumari Coast",
    category: "Coastal & Heritage",
    price: 11999,
    priceUnit: "/ person",
    badge: "4D / 3N",
    image: PACKAGE_IMAGE,
    href: "/contact",
  },
  {
    id: "complete-kerala-grand",
    title: "Complete Kerala Grand Tour",
    category: "Backwaters",
    price: 19999,
    priceUnit: "/ person",
    badge: "6D / 5N",
    image: PACKAGE_IMAGE,
    href: "/contact",
  },
  {
    id: "coorg-mysore-ooty",
    title: "Coorg, Mysore & Ooty Trail",
    category: "South & All India",
    price: 13499,
    priceUnit: "/ person",
    badge: "4D / 3N",
    image: PACKAGE_IMAGE,
    href: "/contact",
  },
  {
    id: "goa-coastal-getaway",
    title: "Goa Coastal Group Getaway",
    category: "Coastal & Heritage",
    price: 14999,
    priceUnit: "/ person",
    badge: "4D / 3N",
    image: PACKAGE_IMAGE,
    href: "/contact",
  },
  {
    id: "manali-shimla-expedition",
    title: "Shimla & Manali Expedition",
    category: "South & All India",
    price: 24999,
    priceUnit: "/ person",
    badge: "7D / 6N",
    image: PACKAGE_IMAGE,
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
