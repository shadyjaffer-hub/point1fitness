import type { ReactNode } from 'react';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import transformations from '../../lib/mock/transformations.json';
import { fetchTransformations } from '../../lib/api/transformations';
import { fetchOffers } from '../../lib/api/offers';
import { dateFromToday, makeOffer } from '../../test/offers';
import { PAGE_SECTIONS } from './sections';
import { useMenuSections } from './useMenuSections';

vi.mock('../../lib/api/transformations', { spy: true });
vi.mock('../../lib/api/offers', { spy: true });

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

const ids = (sections: readonly { id: string }[]) => sections.map((section) => section.id);

describe('useMenuSections', () => {
  beforeEach(() => {
    vi.mocked(fetchTransformations).mockReset();
    vi.mocked(fetchOffers).mockReset();
    vi.mocked(fetchOffers).mockResolvedValue([]);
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
      ids(PAGE_SECTIONS).filter((id) => id !== 'transformations' && id !== 'offers'),
    );
  });

  it('lists Offers right after Results in the registry', () => {
    expect(ids(PAGE_SECTIONS).slice(1, 3)).toEqual(['transformations', 'offers']);
  });

  it('hides Offers while the offers load', () => {
    vi.mocked(fetchOffers).mockReturnValue(new Promise(() => {}));
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    expect(ids(result.current)).not.toContain('offers');
  });

  it('shows Offers while an offer is live', async () => {
    vi.mocked(fetchTransformations).mockResolvedValue(transformations as never);
    vi.mocked(fetchOffers).mockResolvedValue([makeOffer()]);
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    await waitFor(() => expect(ids(result.current)).toContain('offers'));
  });

  it.each([
    ['none exist', []],
    [
      'the only offer has ended',
      [makeOffer({ startDate: dateFromToday(-20), endDate: dateFromToday(-5) })],
    ],
    [
      'the only offer is scheduled',
      [makeOffer({ startDate: dateFromToday(5), endDate: dateFromToday(20) })],
    ],
  ])('hides Offers when %s', async (_label, list) => {
    vi.mocked(fetchTransformations).mockResolvedValue(transformations as never);
    vi.mocked(fetchOffers).mockResolvedValue(list);
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    await waitFor(() => expect(ids(result.current)).toContain('transformations'));
    await waitFor(() => expect(vi.mocked(fetchOffers)).toHaveBeenCalled());
    expect(ids(result.current)).not.toContain('offers');
  });
});
