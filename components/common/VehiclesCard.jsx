import Button from "@/components/common/Button";
import styles from "./vehiclescard.module.css";
import Image from "next/image";

function formatSeats(seats) {
  if (typeof seats === "number" && Number.isFinite(seats)) {
    return `${seats} ${seats === 1 ? "Seat" : "Seats"}`;
  }
  return seats;
}

function SeatIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={styles.seatIcon}
    >
      <path d="M7 18v-6a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v6" />
      <path d="M5 18h14" />
      <path d="M9 6a3 3 0 1 0 6 0 3 3 0 0 0-6 0" />
    </svg>
  );
}

/**
 * Reusable vehicle fleet card displaying image, vehicle name, seat capacity, and action button.
 *
 * @param {object} props
 * @param {string} [props.image] - Image path or URL for the vehicle photo.
 * @param {string} [props.alt] - Accessible alt text for the vehicle image.
 * @param {string} [props.name] - Vehicle name.
 * @param {string} [props.title] - Alias for name.
 * @param {string | number} props.seats - Seat count or formatted label (e.g. 49 or "49 Seats").
 * @param {string} [props.badge] - Optional tag rendered on the image (e.g. "AC Coach").
 * @param {string} [props.buttonText="Book Now"] - CTA button text.
 * @param {string | object} [props.href="/contact"] - Destination route or URL for the CTA button.
 * @param {boolean} [props.external] - Forces an external anchor link when href is provided.
 * @param {Function} [props.onButtonClick] - Optional click handler for the CTA button.
 * @param {string} [props.className=""] - Additional class name for the card root.
 */
export default function VehiclesCard({
  image,
  alt,
  name,
  title,
  seats,
  badge,
  buttonText = "Book Now",
  href = "/contact",
  external,
  onButtonClick,
  className = "",
}) {
  const vehicleName = name || title || "Tourist Vehicle";
  const seatLabel = formatSeats(seats);
  const resolvedHref = onButtonClick && href === "/contact" ? undefined : href;

  return (
    <article className={`${styles.card} ${className}`.trim()}>
      <div className={styles.media}>
        {image ? (
          <Image
            src={image}
            alt={alt || vehicleName}
            width={1200}
            height={900}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
            className={styles.image}
          />
        ) : (
          <div className={styles.mediaFallback} aria-hidden="true" />
        )}

        <div className={styles.mediaOverlay} aria-hidden="true" />

        {badge && <span className={styles.badge}>{badge}</span>}
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{vehicleName}</h3>

        <div className={styles.footer}>
          {seatLabel && (
            <div className={styles.seatBadge}>
              <SeatIcon />
              <span className={styles.seatText}>{seatLabel}</span>
            </div>
          )}

          <Button
            href={resolvedHref}
            external={external}
            onClick={onButtonClick}
            variant="primary"
            size="md"
            className={styles.actionButton}
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </article>
  );
}
