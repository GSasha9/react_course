import { useContext } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { ThemeContext } from '../../context/ThemeContext/ThemeContext';
import './RootLayout.scss';

function RootLayout() {
  const themeContext = useContext(ThemeContext);

  if (!themeContext) {
    throw new Error('RootLayout must be rendered inside ThemeContext.Provider');
  }

  const { theme, setTheme } = themeContext;
  const nextTheme = theme === 'light' ? 'dark' : 'light';

  return (
    <>
      <header className="app-header">
        <h1 className="app-header__brand">Mini-shop</h1>
        <nav className="app-header__nav" aria-label="Main navigation">
          <NavLink className="app-header__link" to="/">
            Catalog
          </NavLink>
          <NavLink className="app-header__link" to="/">
            Cart
          </NavLink>
          <button
            className="app-header__theme-toggle"
            type="button"
            aria-label={`Switch to ${nextTheme} theme`}
            aria-pressed={theme === 'dark'}
            onClick={() => setTheme(nextTheme)}
          >
            {nextTheme === 'dark' ? 'Dark mode' : 'Light mode'}
          </button>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="app-footer">
        <p>2026</p>
      </footer>
    </>
  );
}

export default RootLayout;
