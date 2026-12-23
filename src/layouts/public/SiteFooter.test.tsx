import { screen, waitFor, within } from '@testing-library/react';
import i18n from '../../i18n';
import { fetchGymInfo } from '../../lib/api/gym';
import gymMock from '../../lib/mock/gym.json';
import { gymInfoSchema } from '../../lib/schemas/gym';
import { renderWithProviders } from '../../test/render';
import { SiteFooter } from './SiteFooter';

vi.mock('../../lib/api/gym', { spy: true });

const gym = gymInfoSchema.parse(gymMock);
const TITLE = 'Get the Point 1 coaching app';

describe('SiteFooter app badges', () => {
  beforeEach(async () => {
    vi.mocked(fetchGymInfo).mockReset().mockResolvedValue(gym);
    await i18n.changeLanguage('en');
  });

  it('shows a badge for each store with a link', async () => {
    renderWithProviders(<SiteFooter sections={[]} />);
    const badges = await screen.findByRole('list', { name: TITLE });
    expect(within(badges).getAllByRole('link')).toHaveLength(2);
  });

  it('leaves the badges out when no store link is set', async () => {
    vi.mocked(fetchGymInfo).mockResolvedValue({ ...gym, apps: {} });
    renderWithProviders(<SiteFooter sections={[]} />);
    await waitFor(() => expect(screen.getByRole('link', { name: /Instagram/ })).toBeVisible());
    expect(screen.queryByRole('list', { name: TITLE })).not.toBeInTheDocument();
  });
});
