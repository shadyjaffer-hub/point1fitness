import type { ReactNode } from 'react';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import transformations from '../../lib/mock/transformations.json';
import { fetchTransformations } from '../../lib/api/transformations';
import { PAGE_SECTIONS } from './sections';
import { useMenuSections } from './useMenuSections';

vi.mock('../../lib/api/transformations', { spy: true });

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

const ids = (sections: readonly { id: string }[]) => sections.map((section) => section.id);

describe('useMenuSections', () => {
  beforeEach(() => {
    vi.mocked(fetchTransformations).mockReset();
  });

  it('lists Results right after Services in the registry', () => {
    expect(ids(PAGE_SECTIONS).slice(0, 2)).toEqual(['services', 'transformations']);
  });

  it('keeps Results while the transformations load', () => {
    vi.mocked(fetchTransformations).mockReturnValue(new Promise(() => {}));
    const { result } = renderHook(() => useMenuSections(), { wrapper });
    expect(result.current).toBe(PAGE_SECTIONS);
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
});
