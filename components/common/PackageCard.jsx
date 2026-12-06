import Button from "@/components/common/Button";
import styles from "./packagecard.module.css";

function formatPrice(price) {
    if (typeof price === "number" && Number.isFinite(price)) {
        return `₹${price.toLocaleString("en-IN")}`;
    }
    return price;
}

/**
 * Reusable travel package card displaying image, title, price, and action button.
 *
 * @param {object} props
 * @param {string} [props.image] - Image path or URL for the package cover.
 * @param {string} [props.alt] - Accessible alt text for the cover image.
 * @param {string} props.title - Package title.
 * @param {string | number} props.price - Formatted price string or numeric amount.
 * @param {string} [props.priceLabel="Starting from"] - Small label above the price.
 * @param {string} [props.priceUnit] - Optional suffix next to the price (e.g. "/ person").
 * @param {string} [props.badge] - Optional tag rendered over the cover image (e.g. "3D / 2N").
 * @param {string} [props.buttonText="View Package"] - CTA button text.
 * @param {string | object} [props.href] - Destination route or URL for the CTA button.
 * @param {boolean} [props.external] - Forces an external anchor link when href is provided.
 * @param {Function} [props.onButtonClick] - Optional click handler for the CTA button.
 * @param {string} [props.className=""] - Additional class name for the card root.
 */
export default function PackageCard({
    image,
    alt,
    title,
    price,
    priceLabel = "Starting from",
    priceUnit,
    badge,
    buttonText = "View Package",
    href = "/contact",
    external,
    onButtonClick,
    className = "",
}) {
    const formattedPrice = formatPrice(price);
    const resolvedHref = onButtonClick && href === "/contact" ? undefined : href;

    return (
        <article className={`${styles.card} ${className}`.trim()}>
            <div className={styles.media}>
                {image ? (
                    <img
                        src={image}
                        alt={alt || title || "Travel package"}
                        loading="lazy"
                        className={styles.image}
                    />
                ) : (
                    <div className={styles.mediaFallback} aria-hidden="true" />
                )}

                <div className={styles.mediaOverlay} aria-hidden="true" />
            </div>

            {badge && <span className={styles.badge}>{badge}</span>}

            <div className={styles.body}>
                <h3 className={styles.title}>{title}</h3>

                <div className={styles.footer}>
                    <div className={styles.priceGroup}>
                        {priceLabel && <span className={styles.priceLabel}>{priceLabel}</span>}
                        <div className={styles.priceRow}>
                            <span className={styles.price}>{formattedPrice}</span>
                            {priceUnit && <span className={styles.priceUnit}>{priceUnit}</span>}
                        </div>
                    </div>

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
