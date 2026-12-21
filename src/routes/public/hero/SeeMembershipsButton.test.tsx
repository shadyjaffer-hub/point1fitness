import { screen } from '@testing-library/react';
import i18n from '../../../i18n';
import gym from '../../../lib/mock/gym.json';
import { whatsappNumberSchema } from '../../../lib/schemas/gym';
import { fetchGymInfo } from '../../../lib/api/gym';
import { renderWithProviders } from '../../../test/render';
import type { PageSection } from '../sections';
import { SeeMembershipsButton } from './SeeMembershipsButton';

/** The number as links use it (the mock may hold the local 01… form). */
const studioNumber = whatsappNumberSchema.parse(gym.whatsapp);

vi.mock('../../../lib/api/gym', { spy: true });

const memberships: PageSection[] = [{ id: 'memberships', labelKey: 'services.gymMembership' }];

describe('SeeMembershipsButton', () => {
  beforeEach(async () => {
    vi.mocked(fetchGymInfo).mockReset();
    vi.mocked(fetchGymInfo).mockResolvedValue(gym as never);
    await i18n.changeLanguage('en');
  });

  it('opens WhatsApp about memberships while the Memberships section is missing', async () => {
    renderWithProviders(<SeeMembershipsButton sections={[]} />);
    const link = await screen.findByRole('link', { name: /See memberships.*new tab/ });
    const url = new URL(link.getAttribute('href') ?? '');
    expect(url.origin + url.pathname).toBe(`https://wa.me/${studioNumber}`);
    expect(url.searchParams.get('text')).toBe(
      i18n.t('whatsapp.message.service', { service: i18n.t('services.gymMembership') }),
    );
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('links to the Memberships section once it is on the page', () => {
    renderWithProviders(<SeeMembershipsButton sections={memberships} />);
    const link = screen.getByRole('link', { name: 'See memberships' });
    expect(link).toHaveAttribute('href', '#memberships');
    expect(link).not.toHaveAttribute('target');
  });

  it('renders nothing in WhatsApp mode until the number is known', async () => {
    vi.mocked(fetchGymInfo).mockRejectedValue(new Error('offline'));
    const { container } = renderWithProviders(<SeeMembershipsButton sections={[]} />);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(container).toBeEmptyDOMElement();
  });
});
