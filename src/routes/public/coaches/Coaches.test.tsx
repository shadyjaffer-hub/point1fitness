import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import i18n from '../../../i18n';
import { fetchCoaches } from '../../../lib/api/coaches';
import { queryKeys } from '../../../lib/api/queryKeys';
import coaches from '../../../lib/mock/coaches.json';
import { renderWithProviders } from '../../../test/render';
import { Coaches } from './Coaches';

vi.mock('../../../lib/api/coaches', { spy: true });

const [first] = coaches;
const photo = {
  sources: [
    { url: '/images/coaches/youssef-400.webp', width: 400 },
    { url: '/images/coaches/youssef-800.webp', width: 800 },
  ],
  width: 800,
  height: 1000,
  alt: { en: 'Coach Youssef Adel', ar: 'الكوتش يوسف عادل' },
};

/** Each coach as "name | role", in page order. */
const shown = (items: HTMLElement[]) =>
  items.map((item) =>
    [within(item).getByRole('strong'), within(item).getByRole('paragraph')]
      .map((element) => element.textContent)
      .join(' | '),
  );

describe('Coaches', () => {
  beforeEach(async () => {
    vi.mocked(fetchCoaches)
      .mockReset()
      .mockResolvedValue(coaches as never);
    await i18n.changeLanguage('en');
  });

  it('shows the heading and every coach, in data order', async () => {
    const { container } = renderWithProviders(<Coaches />);
    const section = await screen.findByRole('region', { name: 'Meet the team.' });
    expect(section).toHaveAttribute('id', 'coaches');
    expect(within(section).getByRole('heading', { level: 2 })).toHaveTextContent('Meet the team.');
    expect(within(section).getByText('Coaches')).toBeInTheDocument();
    expect(shown(await within(section).findAllByRole('listitem'))).toEqual([
      'Youssef Adel | Head coach · personal training',
      'Menna Hassan | Nutrition coach',
      'Omar Said | Classes coach',
      'Nada Tarek | Women-only hours coach',
    ]);
    // The mock data has no photos: plain frames, without the design's marker text (FR-006).
    expect(container.querySelector('img')).toBeNull();
    expect(screen.queryByText(/coach photo/i)).not.toBeInTheDocument();
    // Display only (FR-004).
    expect(within(section).queryByRole('link')).not.toBeInTheDocument();
    expect(within(section).queryByRole('button')).not.toBeInTheDocument();
  });

  it('follows the page language', async () => {
    await i18n.changeLanguage('ar');
    renderWithProviders(<Coaches />);
    expect(
      await screen.findByRole('heading', { level: 2, name: 'اتعرف على الفريق.' }),
    ).toBeInTheDocument();
    expect(screen.getByText('الكوتشز')).toBeInTheDocument();
    expect(shown(await screen.findAllByRole('listitem'))).toEqual([
      'يوسف عادل | هيد كوتش · تدريب شخصي',
      'منة حسن | كوتش تغذية',
      'عمر سعيد | كوتش كلاسات',
      'ندى طارق | كوتش مواعيد السيدات',
    ]);
    expect(screen.queryByText('صورة الكوتش')).not.toBeInTheDocument();
  });

  // Their own direction would move text starting with Latin letters to the frame's other side.
  it('lays out names and roles in the page direction, whatever script they start with', async () => {
    await i18n.changeLanguage('ar');
    const latin = {
      ...first,
      name: { en: 'John Smith', ar: 'John Smith' },
      role: { en: 'CrossFit coach', ar: 'CrossFit كوتش' },
    };
    vi.mocked(fetchCoaches).mockResolvedValue([latin] as never);
    renderWithProviders(<Coaches />);
    expect(await screen.findByText('John Smith')).not.toHaveAttribute('dir');
    expect(screen.getByText('CrossFit كوتش')).not.toHaveAttribute('dir');
  });

  it('shows more than four coaches', async () => {
    const more = [...coaches, { ...first, id: 'fifth' }, { ...first, id: 'sixth' }];
    vi.mocked(fetchCoaches).mockResolvedValue(more as never);
    renderWithProviders(<Coaches />);
    expect(await screen.findAllByRole('listitem')).toHaveLength(6);
  });

  it('shows a photo when the coach has one, lazily, with its size and alt text', async () => {
    vi.mocked(fetchCoaches).mockResolvedValue([{ ...first, photo }, coaches[1]] as never);
    renderWithProviders(<Coaches />);
    const img = await screen.findByRole('img', { name: 'Coach Youssef Adel' });
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).toHaveAttribute(
      'srcset',
      '/images/coaches/youssef-400.webp 400w, /images/coaches/youssef-800.webp 800w',
    );
    expect(img).toHaveAttribute('width', '800');
    expect(img).toHaveAttribute('height', '1000');
    expect(screen.getAllByRole('img')).toHaveLength(1); // the other coach's frame stays plain
  });

  it('goes back to the plain frame when a photo fails to load', async () => {
    vi.mocked(fetchCoaches).mockResolvedValue([{ ...first, photo }] as never);
    const { container } = renderWithProviders(<Coaches />);
    fireEvent.error(await screen.findByRole('img', { name: 'Coach Youssef Adel' }));
    expect(container.querySelector('img')).toBeNull();
    expect(screen.getByText('Youssef Adel')).toBeInTheDocument();
  });

  it('keeps the heading and no coaches while loading', () => {
    vi.mocked(fetchCoaches).mockReturnValue(new Promise(() => {}));
    renderWithProviders(<Coaches />);
    expect(screen.getByRole('region')).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it.each([
    ['there are no coaches', () => vi.mocked(fetchCoaches).mockResolvedValue([])],
    ['they fail to load', () => vi.mocked(fetchCoaches).mockRejectedValue(new Error('offline'))],
  ])('renders nothing when %s', async (_label, arrange) => {
    arrange();
    const { container } = renderWithProviders(<Coaches />);
    await waitFor(() => expect(container).toBeEmptyDOMElement());
  });

  it('keeps the coaches on screen when a refresh fails', async () => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={client}>
        <Coaches />
      </QueryClientProvider>,
    );
    await screen.findAllByRole('listitem');
    vi.mocked(fetchCoaches).mockRejectedValue(new Error('offline'));
    await client.refetchQueries({ queryKey: queryKeys.coaches });
    await waitFor(() => expect(client.getQueryState(queryKeys.coaches)?.status).toBe('error'));
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });
});
