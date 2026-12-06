import styles from "./reviewcard.module.css";

function StarIcon({ filled }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`${styles.star} ${filled ? styles.starFilled : styles.starEmpty}`}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function QuoteIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={styles.quoteIcon}
    >
      <path d="M10 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h3v2a2 2 0 0 1-2 2H5v2h1a4 4 0 0 0 4-4V7Zm11 0h-5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h3v2a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4V7Z" />
    </svg>
  );
}

/**
 * Reusable customer review card displaying star rating, review text, profile image, and reviewer name.
 *
 * @param {object} props
 * @param {string} props.name - Reviewer full name.
 * @param {string} props.review - Customer review text.
 * @param {number} [props.rating=5] - Star rating from 1 to 5.
 * @param {string} [props.profileImage] - Profile image URL or path.
 * @param {string} [props.image] - Alias for profileImage.
 * @param {string} [props.subtitle="Verified Traveler"] - Small caption under the reviewer name.
 * @param {string} [props.className=""] - Additional class name for the card root.
 */
export default function ReviewCard({
  name,
  review,
  rating = 5,
  profileImage,
  image,
  subtitle = "Verified Traveler",
  className = "",
}) {
  const avatarSrc = profileImage || image;
  const clampedRating = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));

  return (
    <article className={`${styles.card} ${className}`.trim()}>
      <div className={styles.topRow}>
        <div
          className={styles.stars}
          role="img"
          aria-label={`${clampedRating} out of 5 stars`}
        >
          {Array.from({ length: 5 }, (_, index) => (
            <StarIcon key={index} filled={index < clampedRating} />
          ))}
        </div>

        <QuoteIcon />
      </div>

      <p className={styles.reviewText}>&ldquo;{review}&rdquo;</p>

      <div className={styles.author}>
        {avatarSrc ? (
          <img
            src={avatarSrc}
            alt={name}
            loading="lazy"
            className={styles.avatar}
          />
        ) : (
          <div className={styles.avatarFallback} aria-hidden="true">
            {name?.charAt(0)?.toUpperCase() || "T"}
          </div>
        )}

        <div className={styles.authorInfo}>
          <h3 className={styles.name}>{name}</h3>
          {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
        </div>
      </div>
    </article>
  );
}
