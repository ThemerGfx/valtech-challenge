import styles from "./Banner.module.css";

export default function Banner() {
  return (
    <section className={styles.banner} aria-label="Hero banner">
      <div className={styles.topRule} aria-hidden="true" />

      <div className={styles.panel}>
        <div className={styles.imagePane} aria-hidden="true" />

        <div className={styles.textPane}>
          <h1 className={styles.heading}>Valtech</h1>
          <p className={styles.body}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
            vitae ac risus id massa posuere tincidunt. Vivamus vitae cursus
            lectus. Donec interdum mi nulla, in consequat ex fringilla sed.
            Fusce vitae volutpat est. Nunc aenean vestibulum ligula volutpat.
          </p>
        </div>
      </div>
    </section>
  );
}
