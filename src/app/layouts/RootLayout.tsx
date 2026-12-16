import { NavLink, Outlet } from 'react-router';
import styles from './RootLayout.module.scss';

export default function RootLayout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <nav aria-label="Main navigation" className={styles.nav}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.activeLink}` : styles.link
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.activeLink}` : styles.link
            }
          >
            About
          </NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>2026</footer>
    </div>
  );
}
