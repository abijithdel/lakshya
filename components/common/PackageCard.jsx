import Image from "next/image";
import Button from "@/components/common/Button";
import styles from "./packagecard.module.css";

/**
 * Reusable travel package card displaying image, title, badge, and action button.
 *
 * @param {object} props
 * @param {string} [props.image] - Image path or URL for the package cover.
 * @param {string} [props.alt] - Accessible alt text for the cover image.
 * @param {string} props.title - Package title.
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
    badge,
    buttonText = "View Package",
    href = "/contact",
    external,
    onButtonClick,
    className = "",
}) {
    const resolvedHref = onButtonClick && href === "/contact" ? undefined : href;

    return (
        <article className={`${styles.card} ${className}`.trim()}>
            <div className={styles.media}>
                {image ? (
                    <Image
                        src={image}
                        alt={alt || title || "Travel package"}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
                    <Button
                        href={resolvedHref}
                        external={external}
                        onClick={onButtonClick}
                        variant="primary"
                        size="md"
                        fullWidth
                        className={styles.actionButton}
                    >
                        {buttonText}
                    </Button>
                </div>
            </div>
        </article>
    );
}
