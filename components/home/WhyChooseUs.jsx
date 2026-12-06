import Image from "next/image";
import Button from "@/components/common/Button";
import styles from "@/app/page.module.css";

const WHY_POINTS = [
  {
    id: "kozhikode-hub",
    title: "Kozhikode, Kerala Hub",
    description:
      "Local expertise across Malabar, Wayanad, Munnar, Alleppey, and all-India routes.",
  },
  {
    id: "spotless-fleet",
    title: "Spotless AC Luxury Fleet",
    description:
      "Well-maintained pushback coaches, mini buses, and tempo travellers for every group.",
  },
  {
    id: "ghat-drivers",
    title: "Experienced Ghat & Highway Drivers",
    description:
      "Trained, courteous drivers ensuring safe and punctual hill and highway travel.",
  },
  {
    id: "honest-pricing",
    title: "Transparent Pricing & 24/7 Support",
    description:
      "Honest quotes with zero hidden fees from booking in Kozhikode to return.",
  },
];

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className={styles.whySection}
      aria-labelledby="why-choose-title"
    >
      <div className={styles.whyContainer}>
        <div className={styles.whyGrid}>
          <div className={styles.whyMediaCard}>
            <Image
              src="/hero.jpeg"
              alt="Lakshya Travels luxury coach based in Kozhikode, Kerala"
              fill
              sizes="(max-width: 960px) 100vw, 50vw"
              className={styles.whyImage}
            />
          </div>

          <div className={styles.whyContent}>
            <span className={styles.whyEyebrow}>Why Choose Us</span>
            <h2 id="why-choose-title" className={styles.whyTitle}>
              Your Trusted Travel Partner in{" "}
              <span className={styles.whyTitleAccent}>Kozhikode</span>
            </h2>
            <p className={styles.whyDescription}>
              Based in Kozhikode, Kerala, Lakshya Travels delivers safe,
              comfortable, and memorable journeys with modern coaches and
              reliable local hospitality across South and All India.
            </p>

            <ul className={styles.whyPoints}>
              {WHY_POINTS.map((point) => (
                <li key={point.id} className={styles.whyPointItem}>
                  <span className={styles.whyPointIcon}>
                    <CheckIcon />
                  </span>
                  <div className={styles.whyPointBody}>
                    <h3 className={styles.whyPointTitle}>{point.title}</h3>
                    <p className={styles.whyPointText}>{point.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className={styles.whyActions}>
              <Button
                href="/contact"
                variant="primary"
                size="md"
                className={styles.whyButton}
              >
                Plan Your Journey
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
