import { isRouteErrorResponse } from 'react-router';

export type UserErrorKind = 'notFound' | 'unknown';

/**
 * The one place that turns an unknown error into something a user can act on.
 * Components show the matching `errors.<kind>` copy; they never show raw error text.
 * Error reporting (Sentry) hooks in here later. Never log personal data.
 */
export function classifyError(error: unknown): UserErrorKind {
  if (isRouteErrorResponse(error) && error.status === 404) return 'notFound';
  return 'unknown';
}
