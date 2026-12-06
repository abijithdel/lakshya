"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ReviewCard from "@/components/common/ReviewCard";
import styles from "@/app/page.module.css";

const PROFILE_IMAGE =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP66xZe_6NzZqJBWm79x8S2MHyt4QklAK-9-jQ-IRAFw&s=10";

const CUSTOMER_REVIEWS = [
  {
    id: "arjun-nair",
    name: "Arjun Nair",
    subtitle: "Munnar Family Trip",
    rating: 5,
    review:
      "Booked a 3-day Munnar package with Lakshya Travels. The coach was spotless, the driver knew every scenic spot, and our family felt safe throughout the hill drive.",
    profileImage: PROFILE_IMAGE,
  },
  {
    id: "sneha-menon",
    name: "Sneha Menon",
    subtitle: "Alleppey Backwaters",
    rating: 5,
    review:
      "Seamless planning from pickup to drop-off. The houseboat stay in Alleppey and evening tea stops were unforgettable. Easily the smoothest holiday we have taken.",
    profileImage: PROFILE_IMAGE,
  },
  {
    id: "rahul-krishnan",
    name: "Rahul Krishnan",
    subtitle: "College Industrial Tour",
    rating: 5,
    review:
      "Hired the 49-seater luxury coach for our group tour. Comfortable pushback seats, great sound system, and punctual scheduling across every single destination.",
    profileImage: PROFILE_IMAGE,
  },
  {
    id: "divya-thomas",
    name: "Divya Thomas",
    subtitle: "Wayanad Retreat",
    rating: 5,
    review:
      "Our Wayanad weekend getaway exceeded expectations. The team handled resort check-ins and sightseeing effortlessly so we could simply relax and enjoy the views.",
    profileImage: PROFILE_IMAGE,
  },
  {
    id: "vikram-sharma",
    name: "Vikram Sharma",
    subtitle: "Kochi & Thekkady Tour",
    rating: 4,
    review:
      "Transparent pricing with zero hidden surprises. Everything promised in the itinerary was delivered on time with warm hospitality from the crew.",
    profileImage: PROFILE_IMAGE,
  },
  {
    id: "anjali-raj",
    name: "Anjali Raj",
    subtitle: "Complete Kerala Tour",
    rating: 5,
    review:
      "Travelled with elderly parents and kids—Lakshya Travels took extra care with comfort breaks and smooth driving. Highly recommended for family vacations.",
    profileImage: PROFILE_IMAGE,
  },
];

function ChevronIcon({ direction }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === "left" ? (
        <polyline points="15 18 9 12 15 6" />
      ) : (
        <polyline points="9 18 15 12 9 6" />
      )}
    </svg>
  );
}

export default function Review() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dotCount, setDotCount] = useState(CUSTOMER_REVIEWS.length);
  const [isPaused, setIsPaused] = useState(false);

  const getStepMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return null;

    const slides = track.children;
    if (!slides || slides.length === 0) return null;

    const first = slides[0];
    const second = slides[1];
    const step = second
      ? second.offsetLeft - first.offsetLeft
      : first.offsetWidth;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const totalStops =
      step > 0 ? Math.max(1, Math.round(maxScroll / step) + 1) : 1;

    return { track, step, maxScroll, totalStops };
  }, []);

  const syncMetrics = useCallback(() => {
    const metrics = getStepMetrics();
    if (!metrics) return;

    setDotCount(metrics.totalStops);
    if (metrics.step > 0) {
      const current = Math.round(metrics.track.scrollLeft / metrics.step);
      setActiveIndex(Math.min(current, metrics.totalStops - 1));
    }
  }, [getStepMetrics]);

  const scrollToSlide = useCallback(
    (targetIndex) => {
      const metrics = getStepMetrics();
      if (!metrics) return;

      const boundedIndex =
        ((targetIndex % metrics.totalStops) + metrics.totalStops) %
        metrics.totalStops;
      const targetLeft =
        boundedIndex === metrics.totalStops - 1
          ? metrics.maxScroll
          : Math.min(boundedIndex * metrics.step, metrics.maxScroll);

      metrics.track.scrollTo({
        left: targetLeft,
        behavior: "smooth",
      });
      setActiveIndex(boundedIndex);
    },
    [getStepMetrics]
  );

  const handleNext = useCallback(() => {
    const metrics = getStepMetrics();
    if (!metrics) return;

    const atEnd = metrics.track.scrollLeft >= metrics.maxScroll - 4;
    if (atEnd) {
      scrollToSlide(0);
    } else {
      const current =
        metrics.step > 0
          ? Math.round(metrics.track.scrollLeft / metrics.step)
          : activeIndex;
      scrollToSlide(current + 1);
    }
  }, [activeIndex, getStepMetrics, scrollToSlide]);

  const handlePrev = useCallback(() => {
    const metrics = getStepMetrics();
    if (!metrics) return;

    const atStart = metrics.track.scrollLeft <= 4;
    if (atStart) {
      scrollToSlide(metrics.totalStops - 1);
    } else {
      const current =
        metrics.step > 0
          ? Math.round(metrics.track.scrollLeft / metrics.step)
          : activeIndex;
      scrollToSlide(current - 1);
    }
  }, [activeIndex, getStepMetrics, scrollToSlide]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const rafId = window.requestAnimationFrame(syncMetrics);
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(syncMetrics)
        : null;

    resizeObserver?.observe(track);
    window.addEventListener("resize", syncMetrics);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", syncMetrics);
    };
  }, [syncMetrics]);

  useEffect(() => {
    if (isPaused) return undefined;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return undefined;

    const timer = window.setInterval(() => {
      handleNext();
    }, 3600);

    return () => window.clearInterval(timer);
  }, [handleNext, isPaused]);

  return (
    <section
      id="reviews"
      className={styles.reviews}
      aria-labelledby="reviews-title"
    >
      <div className={styles.reviewsContainer}>
        <div className={styles.reviewsHeader}>
          <span className={styles.reviewsEyebrow}>Traveler Stories</span>
          <h2 id="reviews-title" className={styles.reviewsTitle}>
            What Our{" "}
            <span className={styles.reviewsTitleAccent}>Guests Say</span>
          </h2>
          <p className={styles.reviewsDescription}>
            Real experiences from families, groups, and explorers who travelled
            with Lakshya Travels.
          </p>
        </div>

        <div
          className={styles.reviewsSlider}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div
            ref={trackRef}
            className={styles.reviewsTrack}
            onScroll={syncMetrics}
            role="region"
            aria-label="Customer reviews carousel"
          >
            {CUSTOMER_REVIEWS.map((item) => (
              <div key={item.id} className={styles.reviewSlide}>
                <ReviewCard
                  name={item.name}
                  subtitle={item.subtitle}
                  rating={item.rating}
                  review={item.review}
                  profileImage={item.profileImage}
                />
              </div>
            ))}
          </div>

          <div className={styles.reviewsControls}>
            <button
              type="button"
              className={styles.sliderNavButton}
              onClick={handlePrev}
              aria-label="Previous review"
            >
              <ChevronIcon direction="left" />
            </button>

            <div className={styles.sliderDots} role="tablist" aria-label="Review slides">
              {Array.from({ length: dotCount }, (_, index) => {
                const active = index === activeIndex;
                return (
                  <button
                    key={index}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Go to review slide ${index + 1}`}
                    onClick={() => scrollToSlide(index)}
                    className={`${styles.sliderDot} ${
                      active ? styles.sliderDotActive : ""
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              className={styles.sliderNavButton}
              onClick={handleNext}
              aria-label="Next review"
            >
              <ChevronIcon direction="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
