import { screen } from '@testing-library/react';
import i18n from '../../../i18n';
import gym from '../../../lib/mock/gym.json';
import { fetchGymInfo } from '../../../lib/api/gym';
import { renderWithProviders } from '../../../test/render';
import { HeroHours } from './HeroHours';

vi.mock('../../../lib/api/gym', { spy: true });

describe('HeroHours', () => {
  beforeEach(async () => {
    vi.mocked(fetchGymInfo).mockReset();
    await i18n.changeLanguage('en');
  });

  it('shows the opening hours and women-only sessions from the data', async () => {
    vi.mocked(fetchGymInfo).mockResolvedValue(gym as never);
    renderWithProviders(<HeroHours />);
    expect(await screen.findByText(/^Open/)).toHaveTextContent(
      'Open Sat – Thu · 1 PM – 11 PM · Friday closed',
    );
    expect(screen.getByText(/^Women-only:/)).toHaveTextContent(
      'Women-only: Sat, Sun, Tue · 5 PM – 8 PM · Mon, Wed, Thu · 9 AM – 1 PM',
    );
  });

  it('shows the Arabic wording on the Arabic page', async () => {
    await i18n.changeLanguage('ar');
    vi.mocked(fetchGymInfo).mockResolvedValue(gym as never);
    renderWithProviders(<HeroHours />);
    expect(await screen.findByText(/^مفتوحين/)).toHaveTextContent(
      'مفتوحين من السبت للخميس · من 1 الضهر لـ 11 بالليل · الجمعة إجازة',
    );
    expect(screen.getByText(/^مواعيد السيدات:/)).toHaveTextContent(
      'مواعيد السيدات: السبت والحد والتلات · من 5 العصر لـ 8 بالليل · الاتنين والأربع والخميس · من 9 الصبح لـ 1 الضهر',
    );
  });

  it('hides the women-only line when there are no sessions', async () => {
    vi.mocked(fetchGymInfo).mockResolvedValue({ ...gym, womenOnlyHours: [] } as never);
    renderWithProviders(<HeroHours />);
    expect(await screen.findByText(/^Open/)).toBeInTheDocument();
    expect(screen.queryByText(/^Women-only:/)).toBeNull();
  });

  it('shows nothing while gym info is unavailable', async () => {
    vi.mocked(fetchGymInfo).mockRejectedValue(new Error('offline'));
    const { container } = renderWithProviders(<HeroHours />);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(container).toBeEmptyDOMElement();
  });
});
