import { NavLink, Outlet } from 'react-router-dom';
import './RootLayout.scss';

function RootLayout() {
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
