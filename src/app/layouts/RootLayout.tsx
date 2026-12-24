import { NavLink, Outlet } from 'react-router-dom';

function RootLayout() {
  return (
    <>
      <header>
        <nav>
          <NavLink to="/">Catalog</NavLink>
          <NavLink to="/">Cart</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>2026</p>
      </footer>
    </>
  );
}

export default RootLayout;
