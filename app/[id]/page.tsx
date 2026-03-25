import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { locations } from "@/data/mockData";
import ImageSlider from "@/components/ImageSlider/ImageSlider";
import styles from "./page.module.css";

interface PageProps {
  params: { id: string };
}

/* Pre-render all location pages at build time */
export function generateStaticParams() {
  return locations.map((loc) => ({ id: loc.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const location = locations.find((loc) => loc.id === params.id);
  if (!location) return {};
  return {
    title: `${location.city}, ${location.country} – Valtech`,
    description: location.intro,
  };
}

export default function DetailPage({ params }: PageProps) {
  const location = locations.find((loc) => loc.id === params.id);

  if (!location) {
    notFound();
  }

  return (
    <main id="main-content" className={styles.page}>
      {/* ── Back navigation ─── */}
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/" className={styles.backLink}>
          <span aria-hidden="true">←</span>{" "}
          <span>Back</span>
        </Link>
      </nav>

      {/* ── Hero ─────────────── */}
      <section className={styles.hero} aria-label="Article hero">
        <div className={styles.heroLeft} aria-hidden="true" />
        <div className={styles.heroRight}>
          <p className={styles.heroTagline}>{location.heroTagline}</p>
          <h1 className={styles.heroTitle}>{location.heroTitle}</h1>
        </div>
      </section>

      {/* ── Metadata ─────────── */}
      <div className={styles.meta}>
        <time className={styles.date} dateTime={location.date}>
          {location.date}
        </time>
        <p className={styles.author}>Author: {location.author}</p>
      </div>

      {/* ── Article content ───── */}
      <article className={styles.article}>
        <p className={styles.intro}>{location.intro}</p>

        <blockquote className={styles.blockquote}>
          <p>{location.quote}</p>
        </blockquote>

        <ImageSlider slides={location.slides} />

        <p className={styles.body}>{location.body}</p>
      </article>
    </main>
  );
}
