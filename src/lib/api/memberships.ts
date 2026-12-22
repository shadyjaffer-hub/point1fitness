import membershipsMock from '../mock/memberships.json';
import { membershipsSchema, type Memberships } from '../schemas/memberships';

/**
 * Membership plans and perks, in display order. Reads mock data for now; becomes a Supabase query
 * later (specs/006-memberships-offers/contracts/memberships.md). Parsed with the shared Zod schema.
 */
export async function fetchMemberships(): Promise<Memberships> {
  return membershipsSchema.parse(membershipsMock);
}
