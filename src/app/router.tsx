import { createBrowserRouter } from 'react-router';
import RootLayout from './layouts/RootLayout';
import HomeLayout from '../routes/home/HomeLayout';
import HomeRout from '../routes/home/HomeRout';
import AboutRoute from '../routes/about/AboutRoute';

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        Component: HomeLayout,
        children: [
          {
            Component: HomeRout,
            index: true,
          },
        ],
      },
      {
        path: 'about',
        Component: AboutRoute,
      },
    ],
  },
]);

export default router;
