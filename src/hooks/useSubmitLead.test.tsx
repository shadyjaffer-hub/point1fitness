import type { ReactNode } from 'react';
import { act, renderHook } from '@testing-library/react';
import { QueryClient, QueryClientProvider, onlineManager } from '@tanstack/react-query';
import { submitLead } from '../lib/api/leads';
import type { Lead, LeadInterest } from '../lib/schemas/lead';
import { useSubmitLead } from './useSubmitLead';

vi.mock('../lib/api/leads', { spy: true });

const lead: Lead = {
  name: 'Ahmed',
  phone: '01012345678',
  interest: 'online-coaching',
  locale: 'en',
};

function setup() {
  const client = new QueryClient();
  const { result } = renderHook(() => useSubmitLead(), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    ),
  });
  return (value: Lead) => act(() => result.current.mutateAsync(value));
}

describe('useSubmitLead', () => {
  beforeEach(() => {
    vi.mocked(submitLead).mockReset().mockResolvedValue();
  });

  it('hands over the same number once', async () => {
    const send = setup();
    await send(lead);
    await send({ ...lead, name: 'Ahmed Ali', locale: 'ar' });
    await send(lead);
    expect(vi.mocked(submitLead).mock.calls).toEqual([[lead]]);
  });

  it('remembers a sent number for as long as the page is open', async () => {
    vi.useFakeTimers();
    try {
      const send = setup();
      await send(lead);
      await send({ ...lead, phone: '01112345678' }); // the first is no longer the current one
      await act(() => vi.advanceTimersByTimeAsync(24 * 60 * 60 * 1000));
      await send(lead);
      expect(submitLead).toHaveBeenCalledTimes(2);
    } finally {
      vi.useRealTimers();
    }
  });

  it('hands over another number', async () => {
    const send = setup();
    await send(lead);
    await send({ ...lead, phone: '01112345678' });
    expect(submitLead).toHaveBeenCalledTimes(2);
  });

  it('hands over the same number for another interest (010)', async () => {
    const send = setup();
    await send(lead);
    await send({ ...lead, interest: 'classes' as LeadInterest });
    expect(submitLead).toHaveBeenCalledTimes(2);
  });

  it('can send again after a failure', async () => {
    const send = setup();
    vi.mocked(submitLead).mockRejectedValueOnce(new Error('offline'));
    await expect(send(lead)).rejects.toThrow('offline');
    await send(lead);
    expect(submitLead).toHaveBeenCalledTimes(2);
  });

  it('fails while offline instead of waiting for the connection', async () => {
    onlineManager.setOnline(false);
    try {
      vi.mocked(submitLead).mockRejectedValue(new Error('offline'));
      await expect(setup()(lead)).rejects.toThrow('offline');
    } finally {
      onlineManager.setOnline(true);
    }
  });
});

describe('submitLead', () => {
  beforeEach(() => {
    vi.mocked(submitLead).mockRestore();
  });

  it('refuses a lead that breaks the rules, without repeating its values', async () => {
    const { submitLead: real } =
      await vi.importActual<typeof import('../lib/api/leads')>('../lib/api/leads');
    await expect(real(lead)).resolves.toBeUndefined();
    const error = await real({ ...lead, phone: '0101234' }).catch((reason: Error) => reason);
    expect(String(error)).toBe('Error: Invalid lead');
  });
});
