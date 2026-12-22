import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { submitLead } from '../lib/api/leads';
import type { Lead } from '../lib/schemas/lead';

const SUBMIT_LEAD_KEY = ['submit-lead'] as const;

/** True when this number has already been sent for this interest since the page was opened. */
function wasSent(client: QueryClient, lead: Lead): boolean {
  return client
    .getMutationCache()
    .findAll({ mutationKey: SUBMIT_LEAD_KEY, status: 'success' })
    .some((mutation) => {
      const sent = mutation.state.variables as Lead;
      return sent.phone === lead.phone && sent.interest === lead.interest;
    });
}

/**
 * Sends a lead (specs/012-online-coaching/contracts/lead-form.md). Sending the same number for the
 * same interest again succeeds without handing over a second lead.
 *
 * - Sent leads are remembered in the mutation cache (`gcTime`), which is memory only: a reload
 *   forgets them, and nothing reaches browser storage.
 * - `networkMode: 'always'` makes an offline attempt fail. By default it would wait for the
 *   connection, leaving the form on "Sending…".
 */
export function useSubmitLead() {
  const client = useQueryClient();
  return useMutation({
    mutationKey: SUBMIT_LEAD_KEY,
    mutationFn: async (lead: Lead) => {
      if (!wasSent(client, lead)) await submitLead(lead);
    },
    networkMode: 'always',
    gcTime: Infinity,
  });
}
