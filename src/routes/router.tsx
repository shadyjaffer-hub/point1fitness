import type { ComponentType } from 'react';
import { data, type RouteObject } from 'react-router';
import { RouteErrorBoundary } from '../components/RouteErrorBoundary';

/**
 * Lazy-loads a route module's default export. Every layout and page is its own chunk,
 * so the public site never ships the admin panel's code (docs/architecture.md → Performance).
 */
const load = (importer: () => Promise<{ default: ComponentType }>) => async () => ({
  Component: (await importer()).default,
});

/** Unknown paths become a 404 that the group's error boundary renders. */
const notFound: RouteObject = {
  path: '*',
  loader: () => {
    throw data(null, { status: 404 });
  },
};

/**
 * One route group per flow. Each group has its own layout and its own error boundary.
 * The boundary sits on a pathless child so errors render inside the group's layout;
 * the root boundary catches anything that breaks a layout itself.
 */
export const routes: RouteObject[] = [
  {
    errorElement: <RouteErrorBoundary homePath="/" />,
    hydrateFallbackElement: <div aria-busy="true" />,
    children: [
      {
        path: '/',
        lazy: load(() => import('../layouts/PublicLayout')),
        children: [
          {
            errorElement: <RouteErrorBoundary homePath="/" />,
            children: [
              { index: true, lazy: load(() => import('./public/HomePage')) },
              { path: 'login', lazy: load(() => import('./public/LoginPage')) },
              notFound,
            ],
          },
        ],
      },
      {
        path: '/app',
        lazy: load(() => import('../layouts/CustomerLayout')),
        children: [
          {
            errorElement: <RouteErrorBoundary homePath="/app" />,
            children: [{ index: true, lazy: load(() => import('./customer/TodayPage')) }, notFound],
          },
        ],
      },
      {
        path: '/admin',
        lazy: load(() => import('../layouts/AdminLayout')),
        children: [
          {
            errorElement: <RouteErrorBoundary homePath="/admin" />,
            children: [{ index: true, lazy: load(() => import('./admin/LeadsPage')) }, notFound],
          },
        ],
      },
    ],
  },
];
