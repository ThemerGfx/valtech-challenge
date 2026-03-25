"use client";

import { useState } from "react";
import { SliderSlide } from "@/data/mockData";
import styles from "./ImageSlider.module.css";

interface ImageSliderProps {
  slides: SliderSlide[];
}

export default function ImageSlider({ slides }: ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  /**
   * Circular navigation: when the user goes past the last slide it wraps
   * back to index 0, and going before the first slide wraps to the last.
   * Using the functional form of setState prevents stale-closure bugs.
   */
  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  if (!slides || slides.length === 0) return null;

  // Arrows are disabled (and not just hidden) when there is only one slide,
  // so keyboard and screen-reader users know navigation is unavailable.
  const hasManySlides = slides.length > 1;
  const current = slides[currentIndex];

  return (
    <figure className={styles.slider} aria-label="Image slider">
      <div className={styles.track}>
        {/* Previous arrow */}
        <button
          className={styles.arrow}
          onClick={goToPrev}
          aria-label="Previous slide"
          disabled={!hasManySlides}
        >
          ←
        </button>

        {/* Slide image placeholder */}
        <div
          className={styles.slide}
          aria-hidden="true"
          role="img"
          aria-label={`Slide ${currentIndex + 1} of ${slides.length}`}
        />

        {/* Next arrow */}
        <button
          className={styles.arrow}
          onClick={goToNext}
          aria-label="Next slide"
          disabled={!hasManySlides}
        >
          →
        </button>
      </div>

    </figure>
  );
}
