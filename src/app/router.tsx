import { createBrowserRouter } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import CatalogRout from '../routes/catalog/CatalogRout';

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [{ Component: CatalogRout, index: true }],
  },
]);

export default router;
