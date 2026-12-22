import { leadSchema, type Lead } from '../schemas/lead';

/**
 * Hands a lead over to the studio: resolves once it is safely received, rejects otherwise
 * (specs/012-online-coaching/contracts/lead-form.md).
 *
 * NOT CONNECTED YET: it checks the lead and saves nothing, so nobody sees the request. The admin
 * panel's leads work replaces the body with the real insert, before the site is promoted
 * (docs/features.md → Later). Never log the lead or put its values in an error message.
 */
export async function submitLead(lead: Lead): Promise<void> {
  if (!leadSchema.safeParse(lead).success) throw new Error('Invalid lead');
}
