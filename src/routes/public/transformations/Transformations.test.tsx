import { screen, waitFor, within } from '@testing-library/react';
import i18n from '../../../i18n';
import transformations from '../../../lib/mock/transformations.json';
import { fetchTransformations } from '../../../lib/api/transformations';
import { renderWithProviders } from '../../../test/render';
import { Transformations } from './Transformations';

vi.mock('../../../lib/api/transformations', { spy: true });

const photo = {
  sources: [
    { url: '/images/t/before-400.webp', width: 400 },
    { url: '/images/t/before-800.webp', width: 800 },
  ],
  width: 800,
  height: 1067,
  alt: { en: 'Sara M. before training', ar: 'سارة م. قبل التمرين' },
};

describe('Transformations', () => {
  beforeEach(async () => {
    vi.mocked(fetchTransformations)
      .mockReset()
      .mockResolvedValue(transformations as never);
    await i18n.changeLanguage('en');
  });

  it('shows the heading and one card per entry, in data order', async () => {
    const { container } = renderWithProviders(<Transformations />);
    const heading = await screen.findByRole('heading', {
      level: 2,
      name: 'Members who showed up.',
    });
    const section = screen.getByRole('region', { name: 'Members who showed up.' });
    expect(section).toHaveAttribute('id', 'transformations');
    expect(within(section).getByText('Transformations')).toBeInTheDocument();
    expect(heading).toBeInTheDocument();

    const items = await within(section).findAllByRole('listitem');
    expect(items.map((item) => within(item).getByRole('strong').textContent)).toEqual([
      'Sara M.',
      'Karim A.',
      'Nour H.',
    ]);
    const first = items[0] as HTMLElement;
    expect(within(first).getByText('−8 kg · 12 weeks')).toBeInTheDocument();
    expect(within(first).getByText('Before')).toBeInTheDocument();
    expect(within(first).getByText('After')).toBeInTheDocument();
    // The mock data has no photos: plain frames only (FR-008).
    expect(container.querySelector('img')).toBeNull();
  });

  it('follows the page language', async () => {
    await i18n.changeLanguage('ar');
    renderWithProviders(<Transformations />);
    expect(
      await screen.findByRole('heading', { level: 2, name: 'ناس التزمت وفرقت.' }),
    ).toBeInTheDocument();
    const first = (await screen.findAllByRole('listitem'))[0] as HTMLElement;
    expect(within(first).getByText('سارة م.')).toBeInTheDocument();
    expect(within(first).getByText('8 كيلو أقل · 12 أسبوع')).toBeInTheDocument();
    expect(within(first).getByText('قبل')).toBeInTheDocument();
    expect(within(first).getByText('بعد')).toBeInTheDocument();
  });

  it('shows a photo when the entry has one, lazily and with its alt text', async () => {
    const [first] = transformations;
    vi.mocked(fetchTransformations).mockResolvedValue([{ ...first, before: photo }] as never);
    renderWithProviders(<Transformations />);
    const img = await screen.findByRole('img', { name: 'Sara M. before training' });
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).toHaveAttribute(
      'srcset',
      '/images/t/before-400.webp 400w, /images/t/before-800.webp 800w',
    );
    expect(img).toHaveAttribute('width', '800');
    expect(img).toHaveAttribute('height', '1067');
    expect(screen.getAllByRole('img')).toHaveLength(1); // the after frame stays plain
  });

  it('keeps the heading and no cards while loading', () => {
    vi.mocked(fetchTransformations).mockReturnValue(new Promise(() => {}));
    renderWithProviders(<Transformations />);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  it('renders nothing when there are no entries', async () => {
    vi.mocked(fetchTransformations).mockResolvedValue([]);
    const { container } = renderWithProviders(<Transformations />);
    await waitFor(() => expect(container).toBeEmptyDOMElement());
  });

  it('renders nothing when the data fails to load', async () => {
    vi.mocked(fetchTransformations).mockRejectedValue(new Error('offline'));
    const { container } = renderWithProviders(<Transformations />);
    await waitFor(() => expect(container).toBeEmptyDOMElement());
  });
});
