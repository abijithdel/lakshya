import Image from "next/image";
import Link from "next/link";
import styles from "./footer.module.css";

const MAIN_LINKS = [
  { label: "Home", href: "/" },
  { label: "Packages", href: "/packages" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/lakshya_holidays_",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/:8156811099",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topGrid}>
          <div className={styles.brandColumn}>
            <Link href="/" className={styles.logoLink} aria-label="Lakshya Travels Home">
              <Image
                src="/logo.png"
                alt="Lakshya Travels"
                width={144}
                height={48}
                className={styles.logoImage}
              />
            </Link>

            <p className={styles.tagline}>
              Your Journey, Our Lakshya. Curated Kerala and All-India travel
              packages and luxury AC coach rentals departing from Thrissur.
            </p>

            <div className={styles.socialSection}>
              <span className={styles.socialLabel}>Follow Us</span>
              <div className={styles.socialList}>
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className={styles.socialLink}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <nav className={styles.linksColumn} aria-label="Footer navigation">
            <h2 className={styles.columnTitle}>Main Links</h2>
            <ul className={styles.linkList}>
              {MAIN_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.navLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.contactColumn}>
            <h2 className={styles.columnTitle}>Contact &amp; Address</h2>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon} aria-hidden="true">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div className={styles.contactBody}>
                  <span className={styles.contactLabel}>Address</span>
                  <span className={styles.contactValue}>
                    Thrissur, Kerala, India
                  </span>
                </div>
              </li>

              <li className={styles.contactItem}>
                <span className={styles.contactIcon} aria-hidden="true">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div className={styles.contactBody}>
                  <span className={styles.contactLabel}>Phone</span>
                  <a href="tel:+918156811099" className={styles.contactLink}>
                    +91 8156811099, 8921723433
                  </a>
                </div>
              </li>

              <li className={styles.contactItem}>
                <span className={styles.contactIcon} aria-hidden="true">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <div className={styles.contactBody}>
                  <span className={styles.contactLabel}>Email</span>
                  <a
                    href="mailto:lakshyaholidayss@gmail.com"
                    className={styles.contactLink}
                  >
                    lakshyaholidayss@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; 2026 Lakshya Travels. All rights reserved.
          </p>
          <p className={styles.locationNote}>Thrissur, Kerala</p>
        </div>
      </div>
    </footer>
  );
}
