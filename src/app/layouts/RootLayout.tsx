import { useContext } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { ThemeContext } from '../../context/ThemeContext/ThemeContext';
import './RootLayout.scss';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

function RootLayout() {
  const themeContext = useContext(ThemeContext);

  if (!themeContext) {
    throw new Error('RootLayout must be rendered inside ThemeContext.Provider');
  }

  const { theme, setTheme } = themeContext;
  const nextTheme = theme === 'light' ? 'dark' : 'light';
  const cart = useSelector((state: RootState) => state.cart);

  return (
    <>
      <header className="app-header">
        <h1 className="app-header__brand">Mini-shop</h1>
        <nav className="app-header__nav" aria-label="Main navigation">
          <NavLink className="app-header__link" to="/">
            Catalog
          </NavLink>
          <NavLink className="app-header__link" to="/cart">
            Cart
            {cart.totalItemsCount > 0 && (
              <span className="app-header__cart-badge">
                <span className="app-header__cart-badge-count" data-testid="cart-badge-count">
                  {cart.totalItemsCount} items
                </span>
                <span className="app-header__cart-badge-price">${cart.totalPrice.toFixed(2)}</span>
              </span>
            )}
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
