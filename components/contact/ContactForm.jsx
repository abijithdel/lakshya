"use client";

import { useState } from "react";
import Button from "@/components/common/Button";
import styles from "@/app/contact/page.module.css";

const TRIP_OPTIONS = [
  "Munnar Misty Hills Escape",
  "Alleppey Backwater Bliss",
  "Wayanad Rainforest Retreat",
  "Kochi, Munnar & Thekkady",
  "Kovalam & Kanyakumari Coast",
  "Complete Kerala Grand Tour",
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
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();

    if (!trimmedName) {
      setError("Please enter your full name.");
      return;
    }

    if (!trimmedPhone || trimmedPhone.replace(/\D/g, "").length < 8) {
      setError("Please enter a valid phone or WhatsApp number.");
      return;
    }

    setSubmittedData({
      ...formData,
      name: trimmedName,
      phone: trimmedPhone,
    });
    setFormData(INITIAL_FORM);
    setError("");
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
            Thank you, <strong>{submittedData.name}</strong>! Our Kozhikode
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
          Share your travel details and our team in Kozhikode will get back with
          the best package or vehicle quote.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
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
            placeholder="Tell us your pickup location in Kozhikode, destinations, or preferred vehicle..."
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
          <Button type="submit" variant="primary" size="lg" fullWidth>
            Submit Enquiry
          </Button>
        </div>
      </form>
    </div>
  );
}
