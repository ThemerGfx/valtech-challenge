"use client";

import Link from "next/link";
import { Location } from "@/data/mockData";
import styles from "./Card.module.css";

interface CardProps {
  location: Location;
}

export default function Card({ location }: CardProps) {
  return (
    <article className={styles.card}>
      {/* Image placeholder */}
      <div className={styles.imageWrapper} aria-hidden="true" />

      {/* Text content below image */}
      <div className={styles.content}>
        <p className={styles.country}>{location.country}</p>
        <h2 className={styles.city}>{location.city}</h2>

        <div className={styles.hoverContent}>
          <p className={styles.description}>{location.description}</p>
          <Link
            href={`/${location.id}`}
            className={styles.exploreBtn}
            aria-label={`Explore ${location.city}, ${location.country}`}
          >
            Explore More
          </Link>
        </div>
      </div>
    </article>
  );
}
