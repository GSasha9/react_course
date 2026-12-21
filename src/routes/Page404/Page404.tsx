import { Link } from 'react-router';
import styles from './Page404.module.scss';

export function Page404() {
  return (
    <section className={styles.page} aria-labelledby="not-found-title">
      <div className={styles.content}>
        <p className={styles.code} aria-hidden="true">
          404
        </p>
        <h1 className={styles.title} id="not-found-title">
          Page not found
        </h1>
        <p className={styles.description}>
          The page you requested does not exist or may have been moved.
        </p>
        <Link className={styles.homeLink} to="/">
          Back to characters
        </Link>
      </div>
    </section>
  );
}
