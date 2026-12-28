import { createBrowserRouter } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import CatalogRout from '../routes/catalog/CatalogRout';
import CartRout from '../routes/cart/CartRout';

const basename = window.location.pathname.startsWith(import.meta.env.BASE_URL)
  ? import.meta.env.BASE_URL
  : '/';

const router = createBrowserRouter(
  [
    {
      path: '/',
      Component: RootLayout,
      children: [
        { Component: CatalogRout, index: true },
        { path: 'cart', Component: CartRout },
      ],
    },
  ],
  { basename },
);

export default router;
