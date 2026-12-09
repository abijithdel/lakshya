"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./whatsappbutton.module.css";

const DEFAULT_WHATSAPP_NUMBER = "919847000000";
const DEFAULT_MESSAGE =
  "Hi Lakshya Travels, I would like to enquire about a travel package.";

/**
 * Floating bottom-right WhatsApp action button with entrance popup,
 * tactile click burst animation, and direct WhatsApp redirect.
 *
 * @param {object} props
 * @param {string} [props.phoneNumber="919847000000"] - Digits-only phone number with country code.
 * @param {string} [props.message] - Pre-filled WhatsApp message text.
 * @param {string} [props.label="Chat on WhatsApp"] - Hover tooltip and accessible label text.
 */
export default function WhatsAppButton({
  phoneNumber = DEFAULT_WHATSAPP_NUMBER,
  message = DEFAULT_MESSAGE,
  label = "Chat on WhatsApp",
}) {
  const [burstKey, setBurstKey] = useState(0);
  const [isClicking, setIsClicking] = useState(false);
  const timerRef = useRef(null);

  const sanitizedPhone = phoneNumber.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerClickAnimation = () => {
    setBurstKey((prev) => prev + 1);
    setIsClicking(true);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      setIsClicking(false);
    }, 520);
  };

  const handlePointerDown = () => {
    triggerClickAnimation();
  };

  const handleClick = (event) => {
    // Trigger burst for keyboard activation (Enter) where pointerdown didn't fire.
    if (event.detail === 0) {
      triggerClickAnimation();
    }
  };

  return (
    <div className={styles.wrapper}>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
        className={`${styles.button} ${isClicking ? styles.clicking : ""}`}
      >
        <span className={styles.ambientRing} aria-hidden="true" />

        {burstKey > 0 && (
          <span key={burstKey} className={styles.clickBurst} aria-hidden="true">
            <span className={styles.ripplePrimary} />
            <span className={styles.rippleSecondary} />
          </span>
        )}

        <span className={styles.tooltip} aria-hidden="true">
          <span className={styles.tooltipDot} />
          {label}
        </span>

        <span className={styles.iconWrap} aria-hidden="true">
          <svg
            className={styles.icon}
            viewBox="0 0 32 32"
            fill="currentColor"
            width="28"
            height="28"
          >
            <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.592 4.46 1.716 6.404L3.1 29.04l6.8-1.784a12.76 12.76 0 0 0 6.104 1.544h.006c7.056 0 12.796-5.742 12.796-12.8 0-3.42-1.332-6.634-3.75-9.052A12.72 12.72 0 0 0 16.004 3.2Zm7.448 18.212c-.314.884-1.842 1.69-2.548 1.796-.652.098-1.478.14-2.386-.15-.55-.176-1.258-.41-2.164-.8-3.806-1.644-6.29-5.476-6.48-5.73-.19-.252-1.548-2.062-1.548-3.932 0-1.87.98-2.79 1.326-3.17.348-.38.758-.474 1.01-.474.254 0 .506.002.728.014.234.012.548-.088.856.654.316.76 1.074 2.626 1.168 2.816.096.19.16.412.032.664-.126.254-.19.412-.38.634-.19.222-.4.496-.57.666-.19.19-.388.396-.166.776.222.38.986 1.628 2.118 2.636 1.456 1.298 2.684 1.7 3.064 1.89.38.19.602.158.824-.096.222-.252.95-1.108 1.202-1.488.254-.38.506-.316.854-.19.348.126 2.214 1.044 2.594 1.234.38.19.634.286.728.444.094.158.094.918-.22 1.802Z" />
          </svg>
        </span>
      </a>
    </div>
  );
}
