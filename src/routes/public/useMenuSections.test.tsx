import type { ReactNode } from 'react';
import { act, renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import transformations from '../../lib/mock/transformations.json';
import gym from '../../lib/mock/gym.json';
import onlineCoaching from '../../lib/mock/onlineCoaching.json';
import coaches from '../../lib/mock/coaches.json';
import { fetchCoaches } from '../../lib/api/coaches';
import { fetchGymInfo } from '../../lib/api/gym';
import { fetchOnlineCoaching } from '../../lib/api/onlineCoaching';
import { fetchTransformations } from '../../lib/api/transformations';
import { fetchMemberships } from '../../lib/api/memberships';
import { fetchOffers } from '../../lib/api/offers';
import { queryKeys } from '../../lib/api/queryKeys';
import { makeMemberships } from '../../test/memberships';
import { makeOffer } from '../../test/offers';
import { PAGE_SECTIONS } from './sections';
import { useMenuSections } from './useMenuSections';

vi.mock('../../lib/api/transformations', { spy: true });
vi.mock('../../lib/api/coaches', { spy: true });
vi.mock('../../lib/api/gym', { spy: true });
vi.mock('../../lib/api/onlineCoaching', { spy: true });
vi.mock('../../lib/api/offers', { spy: true });
vi.mock('../../lib/api/memberships', { spy: true });

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

const ids = (sections: readonly { id: string }[]) => sections.map((section) => section.id);

describe('useMenuSections', () => {
  beforeEach(() => {
    vi.mocked(fetchGymInfo)
      .mockReset()
      .mockResolvedValue(gym as never);
    vi.mocked(fetchCoaches)
      .mockReset()
      .mockResolvedValue(coaches as never);
    vi.mocked(fetchTransformations).mockReset();
    vi.mocked(fetchOnlineCoaching)
      .mockReset()
      .mockResolvedValue(onlineCoaching as never);
    vi.mocked(fetchOffers).mockReset();
    vi.mocked(fetchOffers).mockResolvedValue([]);
    vi.mocked(fetchMemberships).mockReset().mockResolvedValue(makeMemberships());
  });

  it('lists Results right after Services in the registry', () => {
    expect(ids(PAGE_SECTIONS).slice(0, 2)).toEqual(['services', 'transformations']);
  });

  it('keeps Results while the transformations load', () => {
    vi.mocked(fetchTransformations).mockReturnValue(new Promise(() => {}));
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    expect(ids(result.current)).toContain('transformations');
  });

  it('keeps Results when there are transformations', async () => {
    vi.mocked(fetchTransformations).mockResolvedValue(transformations as never);
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    await waitFor(() => expect(vi.mocked(fetchTransformations)).toHaveBeenCalled());
    await waitFor(() => expect(ids(result.current)).toContain('transformations'));
  });

  it('keeps Results when a refetch fails but earlier data is still shown', async () => {
    vi.mocked(fetchTransformations)
      .mockResolvedValueOnce(transformations as never)
      .mockRejectedValue(new Error('offline'));
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const keepClient = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    );
    const { result } = renderHook(() => useMenuSections(), { wrapper: keepClient });
    await waitFor(() => expect(client.getQueryState(['transformations'])?.status).toBe('success'));
    await client.refetchQueries({ queryKey: ['transformations'] });
    await waitFor(() => expect(client.getQueryState(['transformations'])?.status).toBe('error'));
    expect(ids(result.current)).toContain('transformations');
  });

  it.each([
    ['there are none', () => vi.mocked(fetchTransformations).mockResolvedValue([])],
    ['they fail to load', () => vi.mocked(fetchTransformations).mockRejectedValue(new Error('x'))],
  ])('hides Results when %s, leaving the other sections', async (_label, arrange) => {
    arrange();
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    await waitFor(() => expect(ids(result.current)).not.toContain('transformations'));
    expect(ids(result.current)).toEqual(
      ids(PAGE_SECTIONS).filter((id) => id !== 'transformations'),
    );
  });

  it('lists Online coaching between Results and Memberships in the registry', () => {
    expect(ids(PAGE_SECTIONS).slice(1, 4)).toEqual([
      'transformations',
      'online-coaching',
      'memberships',
    ]);
  });

  it('keeps Online coaching while its content loads', () => {
    vi.mocked(fetchOnlineCoaching).mockReturnValue(new Promise(() => {}));
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    expect(ids(result.current)).toContain('online-coaching');
  });

  it('hides Online coaching when its content fails to load, leaving the other sections', async () => {
    vi.mocked(fetchTransformations).mockResolvedValue(transformations as never);
    vi.mocked(fetchOnlineCoaching).mockRejectedValue(new Error('x'));
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    await waitFor(() => expect(ids(result.current)).not.toContain('online-coaching'));
    expect(ids(result.current)).toEqual(
      ids(PAGE_SECTIONS).filter((id) => id !== 'online-coaching'),
    );
  });

  it('lists no Offers item in the registry', () => {
    expect(ids(PAGE_SECTIONS)).not.toContain('offers');
  });

  it('keeps Memberships while the plans load', () => {
    vi.mocked(fetchMemberships).mockReturnValue(new Promise(() => {}));
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    expect(ids(result.current)).toContain('memberships');
  });

  it.each([
    ['no offer is live', []],
    ['an offer is live', [makeOffer()]],
  ])('shows Memberships and never Offers when %s', async (_label, list) => {
    vi.mocked(fetchTransformations).mockResolvedValue(transformations as never);
    vi.mocked(fetchOffers).mockResolvedValue(list);
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    await waitFor(() => expect(vi.mocked(fetchMemberships)).toHaveBeenCalled());
    await waitFor(() => expect(ids(result.current)).toContain('transformations'));
    expect(ids(result.current)).toContain('memberships');
    expect(ids(result.current)).not.toContain('offers');
  });

  it('hides Memberships when the plans fail to load, leaving the other sections', async () => {
    vi.mocked(fetchTransformations).mockResolvedValue(transformations as never);
    vi.mocked(fetchMemberships).mockRejectedValue(new Error('x'));
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    await waitFor(() => expect(ids(result.current)).not.toContain('memberships'));
    await waitFor(() => expect(ids(result.current)).toContain('transformations'));
  });

  it('lists Women-only right after Memberships in the registry', () => {
    expect(ids(PAGE_SECTIONS).slice(3, 5)).toEqual(['memberships', 'women-only']);
  });

  it('keeps Women-only while gym info loads', () => {
    vi.mocked(fetchGymInfo).mockReturnValue(new Promise(() => {}));
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    expect(ids(result.current)).toContain('women-only');
  });

  it('keeps Women-only once the sessions have loaded', async () => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(() => useMenuSections(), {
      wrapper: ({ children }) => (
        <QueryClientProvider client={client}>{children}</QueryClientProvider>
      ),
    });
    await waitFor(() => expect(client.getQueryState(queryKeys.gymInfo)?.status).toBe('success'));
    expect(ids(result.current)).toContain('women-only');
  });

  it.each([
    [
      'there are no sessions',
      () => vi.mocked(fetchGymInfo).mockResolvedValue({ ...gym, womenOnlyHours: [] } as never),
    ],
    ['gym info fails to load', () => vi.mocked(fetchGymInfo).mockRejectedValue(new Error('x'))],
  ])('hides Women-only when %s, leaving the other sections', async (_label, arrange) => {
    vi.mocked(fetchTransformations).mockResolvedValue(transformations as never);
    arrange();
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    await waitFor(() => expect(ids(result.current)).not.toContain('women-only'));
    expect(ids(result.current)).toEqual(ids(PAGE_SECTIONS).filter((id) => id !== 'women-only'));
  });

  it('lists Coaches right after Women-only in the registry', () => {
    expect(ids(PAGE_SECTIONS).slice(4, 6)).toEqual(['women-only', 'coaches']);
  });

  it('keeps Coaches while they load', () => {
    vi.mocked(fetchCoaches).mockReturnValue(new Promise(() => {}));
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    expect(ids(result.current)).toContain('coaches');
  });

  it('keeps Coaches once they have loaded', async () => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const { result } = renderHook(() => useMenuSections(), {
      wrapper: ({ children }) => (
        <QueryClientProvider client={client}>{children}</QueryClientProvider>
      ),
    });
    await waitFor(() => expect(client.getQueryState(queryKeys.coaches)?.status).toBe('success'));
    expect(ids(result.current)).toContain('coaches');
  });

  it.each([
    ['there are none', () => vi.mocked(fetchCoaches).mockResolvedValue([])],
    ['they fail to load', () => vi.mocked(fetchCoaches).mockRejectedValue(new Error('x'))],
  ])('hides Coaches when %s, leaving the other sections', async (_label, arrange) => {
    vi.mocked(fetchTransformations).mockResolvedValue(transformations as never);
    arrange();
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    await waitFor(() => expect(ids(result.current)).not.toContain('coaches'));
    expect(ids(result.current)).toEqual(ids(PAGE_SECTIONS).filter((id) => id !== 'coaches'));
  });

  it.each([
    [
      'transformations',
      queryKeys.transformations,
      fetchTransformations,
      transformations as unknown,
    ],
    ['memberships', queryKeys.memberships, fetchMemberships, makeMemberships() as unknown],
    ['women-only', queryKeys.gymInfo, fetchGymInfo, gym as unknown],
    ['online-coaching', queryKeys.onlineCoaching, fetchOnlineCoaching, onlineCoaching as unknown],
    ['coaches', queryKeys.coaches, fetchCoaches, coaches as unknown],
  ])(
    'keeps a failed %s hidden while it retries, until it loads',
    async (id, key, fetcher, data) => {
      vi.mocked(fetchTransformations).mockResolvedValue(transformations as never);
      const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
      vi.mocked(fetcher).mockRejectedValue(new Error('offline'));
      const { result } = renderHook(() => useMenuSections(), {
        wrapper: ({ children }) => (
          <QueryClientProvider client={client}>{children}</QueryClientProvider>
        ),
      });
      await waitFor(() => expect(ids(result.current)).not.toContain(id));

      let load: (value: never) => void = () => {};
      vi.mocked(fetcher).mockReturnValue(new Promise<never>((resolve) => (load = resolve)));
      act(() => void client.refetchQueries({ queryKey: key }));
      await waitFor(() => expect(client.getQueryState(key)?.status).toBe('pending'));
      expect(ids(result.current)).not.toContain(id);

      load(data as never);
      await waitFor(() => expect(ids(result.current)).toContain(id));
    },
  );
});
