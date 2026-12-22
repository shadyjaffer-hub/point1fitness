import offersMock from '../mock/offers.json';
import { offersSchema, type Offer } from '../schemas/offers';

/**
 * Every offer (scheduled, live and ended), in data order. Reads mock data for now; becomes a
 * Supabase query later, which may already leave out offers that aren't live
 * (specs/005-offers/contracts/offers.md). Parsed with the shared Zod schema either way.
 */
export async function fetchOffers(): Promise<Offer[]> {
  return offersSchema.parse(offersMock);
}
