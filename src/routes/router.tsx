import type { ComponentType } from 'react';
import { data, type RouteObject } from 'react-router';
import { RouteErrorBoundary } from '../components/RouteErrorBoundary';
import { membershipsQueryOptions } from '../hooks/useMemberships';
import { offersQueryOptions } from '../hooks/useOffers';
import { appQueryClient } from '../lib/appQueryClient';

/**
 * Lazy-loads a route module's default export. Every layout and page is its own chunk,
 * so the public site never ships the admin panel's code (docs/architecture.md → Performance).
 */
const load = (importer: () => Promise<{ default: ComponentType }>) => async () => ({
  Component: (await importer()).default,
});

/**
 * The public layout renders once its code, the offers and the membership plans are all in, fetched
 * in parallel, so the offer bar is in the layout's first render and never pushes the header down
 * after it has painted (FR-020, specs/005-offers/contracts/offers.md). The bar needs the plans to
 * know whether an offer changes any (006, useShownOffer). Data that fails to load just means no bar.
 */
const loadPublicLayout = async () => {
  const [layout] = await Promise.all([
    load(() => import('../layouts/PublicLayout'))(),
    appQueryClient.prefetchQuery(offersQueryOptions),
    appQueryClient.prefetchQuery(membershipsQueryOptions),
  ]);
  return layout;
};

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
        lazy: loadPublicLayout,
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
