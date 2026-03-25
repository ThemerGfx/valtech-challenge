import type { Metadata } from "next";
import Banner from "@/components/Banner/Banner";
import CardGrid from "@/components/CardGrid/CardGrid";
import { locations } from "@/data/mockData";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Valtech – The Experience Innovation Company",
  description:
    "Discover Valtech offices and innovation hubs around the world.",
};

export default function HomePage() {
  return (
    <main id="main-content" className={styles.page}>
      <Banner />
      <CardGrid locations={locations} />
    </main>
  );
}
