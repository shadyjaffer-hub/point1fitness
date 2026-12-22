import onlineCoachingMock from '../mock/onlineCoaching.json';
import { onlineCoachingSchema, type OnlineCoaching } from '../schemas/onlineCoaching';

/**
 * The online coaching section's content. Reads mock data for now; becomes a Supabase query later
 * (specs/012-online-coaching/contracts/online-coaching.md). Parsed with the shared Zod schema.
 */
export async function fetchOnlineCoaching(): Promise<OnlineCoaching> {
  return onlineCoachingSchema.parse(onlineCoachingMock);
}
