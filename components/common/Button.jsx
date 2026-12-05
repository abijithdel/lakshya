"use client";

import Link from "next/link";
import styles from "./button.module.css";

function isExternalHref(href, external) {
  if (typeof external === "boolean") return external;
  if (typeof href !== "string") return false;
  return /^(https?:\/\/|mailto:|tel:)/i.test(href);
}

/**
 * Dynamic, reusable Button component supporting native buttons,
 * Next.js internal <Link> navigation, and external <a> links.
 *
 * @param {object} props
 * @param {React.ReactNode} [props.children]
 * @param {"primary" | "secondary" | "outline" | "ghost" | "danger"} [props.variant="primary"]
 * @param {"sm" | "md" | "lg"} [props.size="md"]
 * @param {"button" | "submit" | "reset"} [props.type="button"]
 * @param {string | object} [props.href]
 * @param {boolean} [props.external]
 * @param {boolean} [props.fullWidth=false]
 * @param {boolean} [props.pill=false]
 * @param {boolean} [props.iconOnly=false]
 * @param {boolean} [props.loading=false]
 * @param {boolean} [props.disabled=false]
 * @param {React.ReactNode} [props.leftIcon]
 * @param {React.ReactNode} [props.rightIcon]
 * @param {string} [props.className=""]
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  href,
  external,
  fullWidth = false,
  pill = false,
  iconOnly = false,
  loading = false,
  disabled = false,
  leftIcon = null,
  rightIcon = null,
  className = "",
  onClick,
  target,
  rel,
  ref,
  ...rest
}) {
  const isDisabled = disabled || loading;

  const classes = [
    styles.button,
    styles[variant] ?? styles.primary,
    styles[size] ?? styles.md,
    pill ? styles.pill : "",
    fullWidth ? styles.fullWidth : "",
    iconOnly ? styles.iconOnly : "",
    isDisabled ? styles.disabled : "",
    loading ? styles.loading : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {loading ? (
        <span className={styles.spinner} aria-hidden="true" />
      ) : (
        leftIcon && (
          <span className={styles.icon} aria-hidden="true">
            {leftIcon}
          </span>
        )
      )}
      {!(loading && iconOnly) && children != null && (
        <span className={styles.label}>{children}</span>
      )}
      {!loading && rightIcon && (
        <span className={styles.icon} aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </>
  );

  if (href) {
    const handleLinkClick = (event) => {
      if (isDisabled) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      onClick?.(event);
    };

    const { tabIndex, ...linkRest } = rest;

    const sharedLinkProps = {
      ...linkRest,
      ref,
      className: classes,
      onClick: handleLinkClick,
      "aria-disabled": isDisabled || undefined,
      "aria-busy": loading || undefined,
      tabIndex: isDisabled ? -1 : tabIndex,
      target,
      rel,
    };

    if (isExternalHref(href, external)) {
      const safeRel =
        target === "_blank" && !rel ? "noopener noreferrer" : rel;

      return (
        <a href={href} {...sharedLinkProps} rel={safeRel}>
          {content}
        </a>
      );
    }

    return (
      <Link href={href} {...sharedLinkProps}>
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onClick={isDisabled ? undefined : onClick}
      {...rest}
    >
      {content}
    </button>
  );
}
