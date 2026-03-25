import { Location } from "@/data/mockData";
import Card from "@/components/Card/Card";
import styles from "./CardGrid.module.css";

interface CardGridProps {
  locations: Location[];
}

const placements = [
  "featureStart",
  "topMiddle",
  "topEnd",
  "bottomStart",
  "bottomMiddle",
  "featureEnd",
] as const;

export default function CardGrid({ locations }: CardGridProps) {
  return (
    <section className={styles.section} aria-label="Explore our locations">
      <div className={styles.titleRow}>
        <p className={styles.sectionLabel}>Lorem ipsum dolor sit amet</p>
      </div>

      <ul className={styles.grid} role="list">
        {locations.map((location, index) => (
          <li key={location.id} className={styles[placements[index]]}>
            <Card location={location} />
          </li>
        ))}
      </ul>
    </section>
  );
}
