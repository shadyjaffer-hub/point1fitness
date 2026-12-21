import gymMock from '../mock/gym.json';
import { gymInfoSchema, type GymInfo } from '../schemas/gym';

/**
 * Hours and contact details. Reads mock data for now; becomes a Supabase query later.
 * The result is parsed with the shared Zod schema either way.
 */
export async function fetchGymInfo(): Promise<GymInfo> {
  return gymInfoSchema.parse(gymMock);
}
