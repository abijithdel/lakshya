import ContactForm from "@/components/contact/ContactForm";
import styles from "./page.module.css";

export const metadata = {
  title: "Contact Us | Lakshya Travels",
  description:
    "Contact Lakshya Travels in Kozhikode, Kerala for tour packages, luxury coach bookings, and custom group itineraries.",
};

const CONTACT_ITEMS = [
  {
    id: "office",
    label: "Kozhikode Office",
    value: "Kozhikode, Kerala, India",
    note: "Serving Malabar, Kerala & All-India departures",
    href: null,
    icon: (
      <svg
        width="20"
        height="20"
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
    id: "phone",
    label: "Phone & WhatsApp",
    value: "+91 98470 00000",
    note: "Call or message for quick trip quotes",
    href: "tel:+919847000000",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "Email Us",
    value: "info@lakshyatravels.com",
    note: "Replies within a few hours",
    href: "mailto:info@lakshyatravels.com",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    id: "hours",
    label: "Working Hours",
    value: "Mon – Sun · 8:00 AM – 9:00 PM",
    note: "24/7 support during active tours",
    href: null,
    icon: (
      <svg
        width="20"
        height="20"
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

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <section className={styles.heroBanner} aria-labelledby="contact-page-title">
        <div className={styles.container}>
          <div className={styles.heroHeader}>
            <span className={styles.eyebrow}>Get in Touch</span>
            <h1 id="contact-page-title" className={styles.title}>
              Plan Your Next{" "}
              <span className={styles.titleAccent}>Journey</span>
            </h1>
            <p className={styles.subtitle}>
              Reach out to Lakshya Travels in Kozhikode, Kerala for tour
              packages, luxury coach bookings, and custom group itineraries.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.contactSection} aria-label="Contact details and enquiry form">
        <div className={styles.container}>
          <div className={styles.contactGrid}>
            <div className={styles.infoColumn}>
              <div className={styles.infoIntroCard}>
                <h2 className={styles.infoTitle}>Talk to Our Kozhikode Team</h2>
                <p className={styles.infoDescription}>
                  Whether you are planning a family holiday in Munnar, a
                  backwater retreat in Alleppey, or a group tour across India,
                  we help pick the right itinerary and coach for your budget.
                </p>
              </div>

              <ul className={styles.infoList}>
                {CONTACT_ITEMS.map((item) => (
                  <li key={item.id} className={styles.infoItem}>
                    <span className={styles.infoIcon}>{item.icon}</span>
                    <div className={styles.infoBody}>
                      <span className={styles.infoLabel}>{item.label}</span>
                      {item.href ? (
                        <a href={item.href} className={styles.infoValue}>
                          {item.value}
                        </a>
                      ) : (
                        <span className={styles.infoValue}>{item.value}</span>
                      )}
                      <span className={styles.infoNote}>{item.note}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
