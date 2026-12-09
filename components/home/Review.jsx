"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ReviewCard from "@/components/common/ReviewCard";
import styles from "@/app/page.module.css";

const CUSTOMER_REVIEWS = [
  {
    id: "ajith_s",
    name: "Ajith S",
    subtitle: "Munnar Family Trip",
    rating: 5,
    review:
      "Booked a 3-day Munnar package with Lakshya Travels. The coach was spotless, the driver knew every scenic spot, and our family felt safe throughout the hill drive.",
    profileImage: "https://scontent.cdninstagram.com/v/t51.82787-19/518216880_17994929873810586_4223140576076898090_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=108&ig_cache_key=GLBc4x6a9OIaS_4-ACofmpH6m5s6bmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=hAwZnjorCE8Q7kNvwEN29ko&_nc_oc=Adom9ui9mdJJf84BQT_QPlTrDpeMEYrNngjaiADyMc670oMA2zNvMuUzPsHCyYTRFHErp_hKgdQZRX1IlAkYl94P&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=ytvqChQS62I6mLOPGT_jOA&_nc_ss=7a789&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQVrgWt49SXkkE1KiNj_Cd07KXYR3gkxp-i7Nymm1ANAgw&oe=6B1EF40C",
  },
  {
    id: "alan",
    name: "Alan ",
    subtitle: "Alleppey Backwaters",
    rating: 5,
    review:
      "Seamless planning from pickup to drop-off. The houseboat stay in Alleppey and evening tea stops were unforgettable. Easily the smoothest holiday we have taken.",
    profileImage: "https://scontent.cdninstagram.com/v/t51.82787-19/526657598_18026059922706219_2773824525469480909_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=105&ig_cache_key=GD4oZB8rj2QimwpAAM3336W1mn4mbmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=JTWY6u2KbS4Q7kNvwGBgviD&_nc_oc=AdqX-GQ-eLqXWEbNm8-yOAaMwyfXtlMyEgP7if-tNuke_kgjjuMXd2JDuVbAl_Fg-f5ZprD9BUtveBX6osylLO4N&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=fL-xxaxFO8GmwWfKudrR8Q&_nc_ss=7b789&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQUXeZgZO8TIQ7Eu_EF969ND_wb-25Q7i8E81c5MfAL04A&oe=6B1ED8B2",
  },
  {
    id: "rahul-krishnan",
    name: "Rahul Krishnan",
    subtitle: "College Industrial Tour",
    rating: 5,
    review:
      "Hired the 49-seater luxury coach for our group tour. Comfortable pushback seats, great sound system, and punctual scheduling across every single destination.",
    profileImage: "https://scontent.cdninstagram.com/v/t51.82787-19/921016995_18149105896570102_3301218206457502008_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=108&ig_cache_key=GKOa5Tb2vPQBhHpAADiZ89l3SNAtbmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=Uh3qZEvPp0gQ7kNvwHfsP6K&_nc_oc=Adqc_iyJSR-MoOGdter6kk97xPhbB9CKgP8GbtaqX5QuJHnY3L6WA-J02QHtSkzXAGzbO2dtYUw9o6YDig5r_6yp&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=BCL8HqpX4cr-ag9ZkGDqkg&_nc_ss=7b789&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQUG2V69cs4lY_8WhmKbK3-jMoOapFfZyWMSZwMtpYMeMQ&oe=6B1F08D6",
  },
  {
    id: "divya-thomas",
    name: "Shibin KS",
    subtitle: "Wayanad Retreat",
    rating: 5,
    review:
      "Our Wayanad weekend getaway exceeded expectations. The team handled resort check-ins and sightseeing effortlessly so we could simply relax and enjoy the views.",
    profileImage: "https://scontent.cdninstagram.com/v/t51.82787-19/893669326_18059220263804555_3409351754457540429_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=100&ig_cache_key=GM5PRDWLnr7gwyhAAE3ny25bc1AvbmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=IXZ-Ca9EdpwQ7kNvwE08UlE&_nc_oc=Adp_Di1MUp3wEcwjwpuuMvN6SfkmMoyvU0MsF9ivrSkfBFnh2SMHt5gJi66RApnOkW8r4Snsg7wPPGche7ymkZCg&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=EaZHT0U1n5BEoV_1IbBadw&_nc_ss=7b789&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQULQVaxbU6zzCGoNPQm54pY6cm-bTy4HQQ6CyfhJ_dewg&oe=6B1EDC39",
  },
  {
    id: "vikram-sharma",
    name: "Anto",
    subtitle: "Kochi & Thekkady Tour",
    rating: 4,
    review:
      "Transparent pricing with zero hidden surprises. Everything promised in the itinerary was delivered on time with warm hospitality from the crew.",
    profileImage: "https://scontent.cdninstagram.com/v/t51.82787-19/913634985_17979411639157190_605456810723392_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=101&ig_cache_key=GKn2dDbGwQX8LeA-AEBIIeaoJgIAbmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=EYMWSzzzSaYQ7kNvwFrAnqA&_nc_oc=AdqdwEZPgKyuc4yc3XW0liuTs467i1txYSZ_GkGsQI9w79bfPsD2iOryqJpsDgHe367uNBOAXPiGBGz-LxDsyeOn&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=Kw3yQE5lYI0WC_VZkL2dZw&_nc_ss=7b789&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQUcg9BLiDd-AfEIvXCCPURRrc6DP-Oj0uzW31TSvGC13Q&oe=6B1F06C5",
  },
  {
    id: "anjali-raj",
    name: "Dawn",
    subtitle: "Complete Kerala Tour",
    rating: 5,
    review:
      "Travelled with elderly parents and kids—Lakshya Travels took extra care with comfort breaks and smooth driving. Highly recommended for family vacations.",
    profileImage: "https://scontent.cdninstagram.com/v/t51.82787-19/899488291_18120948974280965_6288237881931778826_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=109&ig_cache_key=GCManTUF4Zo26GBAAArLsn8JT0RXbmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=9z6Z_lxhaykQ7kNvwE7oxSl&_nc_oc=AdqlaztOHfVTNPa8B6-xYshMuDvuLCpXKS6oSXbdczJGGRC4-EhN4SyifoiWBEmv3Z7NrHr7CfVsWOE_ydAKod5j&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=KGVy7we2aWBvVm0NICpL_Q&_nc_ss=7b789&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQXkjjqWXzGXXtarI1YVqpBbDkK1k_KlBBXPtqxtQuruNQ&oe=6B1EEAA6",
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
