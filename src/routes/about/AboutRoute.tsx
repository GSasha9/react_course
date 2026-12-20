import styles from './AboutRoute.module.scss';

export default function AboutRoute() {
  return (
    <section className={styles.page} aria-labelledby="about-title">
      <article className={styles.card}>
        <h1 className={styles.title} id="about-title">
          Hello, my name is Sasha Hurbanava
        </h1>
        <p className={styles.description}>Welcome to my React character catalog.</p>
        <a
          className={styles.courseLink}
          href="https://rs.school/courses/reactjs/"
          target="_blank"
          rel="noreferrer"
        >
          Explore the React course
        </a>
      </article>
    </section>
  );
}
