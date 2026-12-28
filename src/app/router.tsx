import { createBrowserRouter } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import CatalogRout from '../routes/catalog/CatalogRout';
import CartRout from '../routes/cart/CartRout';

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { Component: CatalogRout, index: true },
      { path: 'cart', Component: CartRout },
    ],
  },
]);

export default router;
