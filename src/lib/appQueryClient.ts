import { createQueryClient } from './queryClient';

/**
 * The app's query client. A module so the router can prefetch into the same cache the components
 * read (offers, 005); tests create their own with createQueryClient.
 */
export const appQueryClient = createQueryClient();
