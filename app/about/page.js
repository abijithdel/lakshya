import Image from "next/image";
import Button from "@/components/common/Button";
import { createPageMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about Lakshya Travels in Thrissur, Kerala—our story, modern AC luxury coach & tempo traveller fleet, experienced drivers, and commitment to safe journeys across India.",
  path: "/about",
  keywords: [
    "About Lakshya Travels",
    "Thrissur tour operator",
    "Kerala tourist coach fleet",
    "reliable travel agency Thrissur",
  ],
});

const HIGHLIGHTS = [
  {
    value: "Thrissur",
    label: "Kerala Home Base",
    note: "Convenient departures across Thrissur and Kerala",
  },
  {
    value: "AC Fleet",
    label: "Coaches & Travellers",
    note: "49-seaters, mini coaches, and tempo travellers",
  },
  {
    value: "All India",
    label: "Curated Destinations",
    note: "Hills, backwaters, beaches, and interstate tours",
  },
  {
    value: "24/7",
    label: "Trip Coordination",
    note: "Dedicated support from enquiry to return home",
  },
];

const CORE_VALUES = [
  {
    id: "safety-comfort",
    title: "Safety & Comfort First",
    description:
      "Every coach and traveller undergoes thorough mechanical and cleanliness checks before departure, driven by experienced hill and highway professionals.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: "local-expertise",
    title: "Rooted in Kerala Hospitality",
    description:
      "Based in Thrissur, we know the scenic stops, best seasonal routes, and trusted stays across Munnar, Wayanad, Alleppey, and South India.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    id: "transparent-service",
    title: "Honest & Personal Planning",
    description:
      "From family vacations to college industrial tours and group pilgrimages, we provide clear pricing with zero hidden surprises.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <section className={styles.heroBanner} aria-labelledby="about-page-title">
        <div className={styles.container}>
          <div className={styles.heroHeader}>
            <span className={styles.eyebrow}>About Lakshya Travels</span>
            <h1 id="about-page-title" className={styles.title}>
              Your Journey,{" "}
              <span className={styles.titleAccent}>Our Lakshya</span>
            </h1>
            <p className={styles.subtitle}>
              Based in Thrissur, Kerala, we bring people together through safe,
              comfortable, and thoughtfully planned travel experiences across
              God&apos;s Own Country and India.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.storySection} aria-labelledby="our-story-title">
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div className={styles.storyMediaCard}>
              <Image
                src="/hero.jpeg"
                alt="Lakshya Travels luxury coach on a scenic Kerala route"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={styles.storyImage}
              />
            </div>

            <div className={styles.storyContent}>
              <span className={styles.sectionEyebrow}>Who We Are</span>
              <h2 id="our-story-title" className={styles.storyTitle}>
                Driven by Care &amp; Reliability from{" "}
                <span className={styles.titleAccent}>Thrissur</span>
              </h2>
              <p className={styles.storyText}>
                At Lakshya Travels, every trip begins with one clear goal—making
                travel effortless and memorable for every guest on board.
                Operating out of Thrissur, Kerala, we serve families, college
                groups, corporate teams, and pilgrims with modern AC coaches and
                curated tour packages.
              </p>
              <p className={styles.storyText}>
                Whether it is a misty weekend escape to Munnar and Wayanad, a
                tranquil Alleppey houseboat retreat, or a multi-day tour across
                South and North India, our team handles route planning, vehicle
                comfort, and on-road coordination with personal attention.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.highlightsSection} aria-label="Company highlights">
        <div className={styles.container}>
          <div className={styles.highlightsGrid}>
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className={styles.highlightCard}>
                <span className={styles.highlightValue}>{item.value}</span>
                <span className={styles.highlightLabel}>{item.label}</span>
                <p className={styles.highlightNote}>{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.valuesSection} aria-labelledby="values-title">
        <div className={styles.container}>
          <div className={styles.valuesHeader}>
            <span className={styles.sectionEyebrow}>Our Promise</span>
            <h2 id="values-title" className={styles.valuesTitle}>
              What Sets{" "}
              <span className={styles.titleAccent}>Lakshya Travels</span> Apart
            </h2>
            <p className={styles.valuesSubtitle}>
              We combine well-maintained vehicles with dependable local service
              so every mile feels relaxed and welcoming.
            </p>
          </div>

          <div className={styles.valuesGrid}>
            {CORE_VALUES.map((item) => (
              <article key={item.id} className={styles.valueCard}>
                <span className={styles.valueIcon}>{item.icon}</span>
                <h3 className={styles.valueTitle}>{item.title}</h3>
                <p className={styles.valueText}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection} aria-labelledby="about-cta-title">
        <div className={styles.container}>
          <div className={styles.ctaCard}>
            <div className={styles.ctaContent}>
              <span className={styles.sectionEyebrow}>Start Travelling</span>
              <h2 id="about-cta-title" className={styles.ctaTitle}>
                Ready to Plan Your Next Trip from Thrissur?
              </h2>
              <p className={styles.ctaDescription}>
                Browse our popular packages or speak directly with our team for
                a tailored itinerary and coach quote.
              </p>
            </div>

            <div className={styles.ctaActions}>
              <Button
                href="/packages"
                variant="outline"
                size="lg"
                className={styles.ctaButton}
              >
                Explore Packages
              </Button>
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className={styles.ctaButton}
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
