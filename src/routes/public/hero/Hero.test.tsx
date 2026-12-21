import { screen, waitFor, within } from '@testing-library/react';
import i18n from '../../../i18n';
import gym from '../../../lib/mock/gym.json';
import hero from '../../../lib/mock/hero.json';
import { fetchGymInfo } from '../../../lib/api/gym';
import { fetchHeroContent } from '../../../lib/api/hero';
import { queryKeys } from '../../../lib/api/queryKeys';
import { renderWithProviders } from '../../../test/render';
import { Hero } from './Hero';

vi.mock('../../../lib/api/gym', { spy: true });
vi.mock('../../../lib/api/hero', { spy: true });

const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('Hero', () => {
  beforeEach(async () => {
    vi.mocked(fetchGymInfo)
      .mockReset()
      .mockResolvedValue(gym as never);
    vi.mocked(fetchHeroContent)
      .mockReset()
      .mockResolvedValue(hero as never);
    await i18n.changeLanguage('en');
  });

  it('shows the content from the hero data, with the headline as the only h1', async () => {
    renderWithProviders(<Hero sections={[]} />);
    const heading = await screen.findByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Train with a point.');
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('region', { name: 'Train with a point.' })).toBeInTheDocument();
    expect(screen.getByText('Fitness studio · New Cairo')).toBeInTheDocument();
    expect(screen.getByText(/^Personal training, open gym/)).toBeInTheDocument();

    const photo = screen.getByRole('img', { name: 'Gym training floor' });
    expect(photo).toHaveAttribute(
      'srcset',
      '/images/hero/hero-gym-800.webp 800w, /images/hero/hero-gym-1400.webp 1400w',
    );
    expect(photo).toHaveAttribute('width', '1400');
    expect(photo).toHaveAttribute('height', '933');
  });

  it('follows changes to the hero data and the page language', async () => {
    vi.mocked(fetchHeroContent).mockResolvedValue({
      ...hero,
      headline: { en: 'New headline', ar: 'عنوان جديد' },
    } as never);
    await i18n.changeLanguage('ar');
    renderWithProviders(<Hero sections={[]} />);
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('عنوان جديد');
    expect(screen.getByRole('img', { name: 'صالة تدريب في جيم' })).toBeInTheDocument();
  });

  it('has a main WhatsApp button with the general message', async () => {
    renderWithProviders(<Hero sections={[]} />);
    const link = await screen.findByRole('link', { name: /Chat with us on WhatsApp/ });
    expect(new URL(link.getAttribute('href') ?? '').searchParams.get('text')).toBe(
      i18n.t('whatsapp.message.general'),
    );
  });

  it('shows the hours lines and the See memberships button', async () => {
    renderWithProviders(<Hero sections={[]} />);
    expect(await screen.findByText(/^Open/)).toHaveTextContent(/^Open Sat – Thu/);
    expect(screen.getByRole('link', { name: /See memberships/ })).toBeInTheDocument();
  });

  it('keeps its space but shows no copy while the content loads', () => {
    vi.mocked(fetchHeroContent).mockReturnValue(new Promise(() => {}));
    const { container } = renderWithProviders(<Hero sections={[]} />);
    const section = container.querySelector('section');
    expect(section).toHaveAttribute('aria-busy', 'true');
    expect(section).toBeEmptyDOMElement();
  });

  it('is left out when the content fails to load', async () => {
    vi.mocked(fetchHeroContent).mockRejectedValue(new Error('offline'));
    const { container } = renderWithProviders(<Hero sections={[]} />);
    await waitFor(() => expect(container).toBeEmptyDOMElement());
  });

  it('keeps the content on screen when a later refresh fails', async () => {
    const { client } = renderWithProviders(<Hero sections={[]} />);
    await screen.findByRole('heading', { level: 1 });
    vi.mocked(fetchHeroContent).mockRejectedValue(new Error('offline'));
    await client.refetchQueries({ queryKey: queryKeys.heroContent });
    expect(client.getQueryState(queryKeys.heroContent)?.status).toBe('error');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Train with a point.');
  });

  it('has no WhatsApp buttons or hours while the studio number is unavailable', async () => {
    vi.mocked(fetchGymInfo).mockRejectedValue(new Error('offline'));
    renderWithProviders(<Hero sections={[]} />);
    const region = await screen.findByRole('region');
    await tick();
    expect(within(region).queryByRole('link')).toBeNull();
    expect(within(region).queryByText(/^Open/)).toBeNull();
  });
});
