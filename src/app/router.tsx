import { createBrowserRouter } from 'react-router';
import RootLayout from './layouts/RootLayout';
import HomeLayout from '../routes/home/HomeLayout';
import HomeRout from '../routes/home/HomeRout';
import AboutRoute from '../routes/about/AboutRoute';
import { Page404 } from '../routes/page404/Page404';

const router = createBrowserRouter(
  [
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
        {
          path: '*',
          Component: Page404,
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/+$/u, '') || '/' },
);

export default router;
