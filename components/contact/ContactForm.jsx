"use client";

import { useState } from "react";
import Button from "@/components/common/Button";
import styles from "@/app/contact/page.module.css";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = (
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || ""
).trim();

const TRIP_OPTIONS = [
  "Cultural Heritage (5D / 4N)",
  "Elegant Beauty (8D / 7N)",
  "Enchanting Beauty (7D / 6N)",
  "Floating Heaven (6D / 5N)",
  "Glory of Green Lush (6D / 5N)",
  "Ravishing Kerala (5D / 4N)",
  "Wonderful Holidays (9D / 8N)",
  "Memorable Tour (8D / 7N)",
  "Mesmerising in Kerala (6D / 5N)",
  "Dream Vacation (6D / 5N)",
  "Splendid Holidays (10D / 9N)",
  "Luxury Coach / Vehicle Rental",
  "Custom Family / Group Tour",
];

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  tripType: TRIP_OPTIONS[0],
  travelDate: "",
  travelers: "",
  message: "",
  botcheck: false,
};

function CheckCircleIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (error) setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      setError("Please enter your full name.");
      return;
    }

    if (!trimmedPhone || trimmedPhone.replace(/\D/g, "").length < 8) {
      setError("Please enter a valid phone or WhatsApp number.");
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (formData.botcheck) {
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      setError(
        "Form submission is not configured yet. Please set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY or contact us directly on WhatsApp."
      );
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Travel Enquiry: ${formData.tripType} — ${trimmedName}`,
          from_name: "Lakshya Travels Website",
          name: trimmedName,
          phone: trimmedPhone,
          ...(trimmedEmail ? { email: trimmedEmail, replyto: trimmedEmail } : {}),
          package_or_service: formData.tripType,
          travel_date: formData.travelDate || "Not specified",
          travelers: formData.travelers || "Not specified",
          message: trimmedMessage || "No additional notes provided.",
          botcheck: formData.botcheck,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Could not submit your enquiry. Please try again."
        );
      }

      setSubmittedData({
        ...formData,
        name: trimmedName,
        phone: trimmedPhone,
      });
      setFormData(INITIAL_FORM);
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : "Network error while sending your enquiry. Please try again or reach us on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedData) {
    return (
      <div className={styles.formCard}>
        <div className={styles.successBox} role="status" aria-live="polite">
          <span className={styles.successIcon}>
            <CheckCircleIcon />
          </span>
          <h2 className={styles.successTitle}>Enquiry Received</h2>
          <p className={styles.successText}>
            Thank you, <strong>{submittedData.name}</strong>! Our Thrissur
            travel team will contact you shortly on{" "}
            <strong>{submittedData.phone}</strong> regarding{" "}
            <strong>{submittedData.tripType}</strong>.
          </p>
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => setSubmittedData(null)}
          >
            Send Another Enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.formCard}>
      <div className={styles.formHeader}>
        <h2 className={styles.formTitle}>Send an Enquiry</h2>
        <p className={styles.formSubtitle}>
          Share your travel details and our team in Thrissur will get back with
          the best package or vehicle quote.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <input
          type="checkbox"
          name="botcheck"
          checked={formData.botcheck}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ display: "none" }}
        />

        <div className={styles.fieldGrid}>
          <div className={styles.field}>
            <label htmlFor="contact-name" className={styles.label}>
              Full Name <span className={styles.required}>*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              value={formData.name}
              onChange={handleChange}
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-phone" className={styles.label}>
              Phone / WhatsApp <span className={styles.required}>*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+91 98470 00000"
              value={formData.phone}
              onChange={handleChange}
              className={styles.input}
            />
          </div>
        </div>

        <div className={styles.fieldGrid}>
          <div className={styles.field}>
            <label htmlFor="contact-email" className={styles.label}>
              Email Address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-trip" className={styles.label}>
              Package or Service
            </label>
            <select
              id="contact-trip"
              name="tripType"
              value={formData.tripType}
              onChange={handleChange}
              className={styles.input}
            >
              {TRIP_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.fieldGrid}>
          <div className={styles.field}>
            <label htmlFor="contact-date" className={styles.label}>
              Preferred Travel Date
            </label>
            <input
              id="contact-date"
              name="travelDate"
              type="date"
              value={formData.travelDate}
              onChange={handleChange}
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-travelers" className={styles.label}>
              Number of Travelers
            </label>
            <input
              id="contact-travelers"
              name="travelers"
              type="number"
              min="1"
              max="200"
              placeholder="e.g. 12"
              value={formData.travelers}
              onChange={handleChange}
              className={styles.input}
            />
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-message" className={styles.label}>
            Trip Details &amp; Notes
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder="Tell us your pickup location in Thrissur, destinations, or preferred vehicle..."
            value={formData.message}
            onChange={handleChange}
            className={styles.textarea}
          />
        </div>

        {error && (
          <p className={styles.errorText} role="alert">
            {error}
          </p>
        )}

        <div className={styles.submitRow}>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isSubmitting}
          >
            {isSubmitting ? "Sending Enquiry..." : "Submit Enquiry"}
          </Button>
        </div>
      </form>
    </div>
  );
}
