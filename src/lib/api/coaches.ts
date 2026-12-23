import coachesMock from '../mock/coaches.json';
import { coachesSchema, type Coach } from '../schemas/coaches';

/**
 * The coaches, in display order. Reads mock data for now; becomes a Supabase query later
 * (specs/008-coaches/contracts/coaches.md). Parsed with the shared Zod schema either way.
 */
export async function fetchCoaches(): Promise<Coach[]> {
  return coachesSchema.parse(coachesMock);
}
