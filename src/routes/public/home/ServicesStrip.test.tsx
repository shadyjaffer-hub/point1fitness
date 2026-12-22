import { act, screen, waitFor, within } from '@testing-library/react';
import { PAGE_SECTIONS } from '../sections';
import i18n from '../../../i18n';
import gym from '../../../lib/mock/gym.json';
import { fetchGymInfo } from '../../../lib/api/gym';
import { fetchMemberships } from '../../../lib/api/memberships';
import { whatsappNumberSchema } from '../../../lib/schemas/gym';
import { renderWithProviders } from '../../../test/render';
import type { PageSection } from '../sections';
import { ServicesStrip } from './ServicesStrip';

vi.mock('../../../lib/api/gym', { spy: true });
vi.mock('../../../lib/api/memberships', { spy: true });

/** The number as links use it (the mock may hold the local 01… form). */
const studioNumber = whatsappNumberSchema.parse(gym.whatsapp);

const messageOf = (link: HTMLElement) =>
  new URL(link.getAttribute('href') ?? '').searchParams.get('text');

/** The tile link whose accessible name starts with the tile's label. */
const tileLink = (label: string) => screen.getByRole('link', { name: new RegExp(`^${label}`) });

describe('ServicesStrip', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  describe('WhatsApp tiles (US1)', () => {
    it('opens WhatsApp in a new tab with the studio number', async () => {
      renderWithProviders(<ServicesStrip sections={[]} />);
      for (const label of ['Personal training', 'Classes', 'Nutrition plans']) {
        const link = await screen.findByRole('link', { name: new RegExp(`^${label}`) });
        expect(link).toHaveAttribute(
          'href',
          expect.stringMatching(`^https://wa\\.me/${studioNumber}\\?`),
        );
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
        expect(link).toHaveAccessibleName(`${label} opens WhatsApp in a new tab`);
      }
    });

    it('names the service for personal training and nutrition plans', async () => {
      renderWithProviders(<ServicesStrip sections={[]} />);
      await screen.findAllByRole('link');
      expect(messageOf(tileLink('Personal training'))).toContain('personal training');
      expect(messageOf(tileLink('Nutrition plans'))).toContain('a nutrition plan');
    });

    it("asks for this week's schedule from the classes tile", async () => {
      renderWithProviders(<ServicesStrip sections={[]} />);
      await screen.findAllByRole('link');
      expect(messageOf(tileLink('Classes'))).toBe(i18n.t('whatsapp.message.classesSchedule'));
    });

    it('follows a language switch', async () => {
      renderWithProviders(<ServicesStrip sections={[]} />);
      await screen.findAllByRole('link');
      await act(() => i18n.changeLanguage('ar'));
      expect(messageOf(tileLink('كلاسات'))).toBe(
        i18n.t('whatsapp.message.classesSchedule', { lng: 'ar' }),
      );
      expect(messageOf(tileLink('تدريب شخصي'))).toContain('التدريب الشخصي');
    });

    it('shows WhatsApp tiles as plain, unfocusable text until the number is available', () => {
      renderWithProviders(<ServicesStrip sections={[]} />);
      // Before the gym-info query resolves: names are shown, nothing is a link.
      expect(screen.queryAllByRole('link')).toHaveLength(0);
      expect(screen.getByText('Personal training')).toBeInTheDocument();
    });
  });

  describe('Gym membership and women-only tiles (US2)', () => {
    const withSections: PageSection[] = [
      { id: 'memberships', labelKey: 'sections.services' },
      { id: 'women-only', labelKey: 'sections.services' },
    ];

    it('open WhatsApp naming the service while their sections are missing', async () => {
      renderWithProviders(<ServicesStrip sections={[]} />);
      await screen.findAllByRole('link');
      const membership = tileLink('Gym membership');
      expect(membership).toHaveAttribute('target', '_blank');
      expect(messageOf(membership)).toContain('a gym membership');
      expect(messageOf(tileLink('Women-only hours'))).toContain('the women-only hours');
    });

    it('jump to their sections, in the same tab, once registered', async () => {
      renderWithProviders(<ServicesStrip sections={withSections} />);
      await waitFor(() => expect(screen.getAllByRole('link')).toHaveLength(5));
      const membership = screen.getByRole('link', { name: 'Gym membership' });
      expect(membership).toHaveAttribute('href', '#memberships');
      expect(membership).not.toHaveAttribute('target');
      expect(screen.getByRole('link', { name: 'Women-only hours' })).toHaveAttribute(
        'href',
        '#women-only',
      );
    });
  });

  // specs/007-women-only-hours FR-009: without the test-only list, tiles follow the real page.
  describe('Tiles follow the sections on the page (007)', () => {
    beforeEach(() => {
      vi.mocked(fetchGymInfo).mockClear();
    });

    afterEach(() => {
      vi.mocked(fetchGymInfo).mockReset();
      vi.mocked(fetchMemberships).mockReset();
    });

    it('jump to Memberships and Women-only on the shipped data', async () => {
      renderWithProviders(<ServicesStrip />);
      await waitFor(() => expect(screen.getAllByRole('link')).toHaveLength(5));
      expect(screen.getByRole('link', { name: 'Gym membership' })).toHaveAttribute(
        'href',
        '#memberships',
      );
      expect(screen.getByRole('link', { name: 'Women-only hours' })).toHaveAttribute(
        'href',
        '#women-only',
      );
    });

    it('opens WhatsApp from the women-only tile when there are no sessions', async () => {
      vi.mocked(fetchGymInfo).mockResolvedValue({
        ...gym,
        whatsapp: studioNumber,
        womenOnlyHours: [],
      } as never);
      renderWithProviders(<ServicesStrip />);
      await waitFor(() => expect(tileLink('Women-only hours')).toHaveAttribute('target', '_blank'));
      expect(messageOf(tileLink('Women-only hours'))).toBe(
        "Hi Point 1! I'm interested in the women-only hours. Can you tell me more?",
      );
    });

    it('shows the women-only tile as plain text when gym info fails', async () => {
      vi.mocked(fetchGymInfo).mockRejectedValue(new Error('offline'));
      renderWithProviders(<ServicesStrip />);
      await waitFor(() =>
        expect(screen.queryByRole('link', { name: /^Women-only hours/ })).toBeNull(),
      );
      expect(screen.getByText('Women-only hours')).toBeInTheDocument();
      // The switch to plain text must not start another request, which would loop.
      expect(fetchGymInfo).toHaveBeenCalledTimes(1);
    });

    it('opens WhatsApp from the membership tile when the plans fail to load', async () => {
      vi.mocked(fetchMemberships).mockRejectedValue(new Error('offline'));
      renderWithProviders(<ServicesStrip />);
      await waitFor(() => expect(tileLink('Gym membership')).toHaveAttribute('target', '_blank'));
      expect(messageOf(tileLink('Gym membership'))).toContain('a gym membership');
    });
  });

  describe('Layout and menu (US3)', () => {
    it('shows the heading and the five tiles in order', () => {
      renderWithProviders(<ServicesStrip sections={[]} />);
      const strip = screen.getByRole('region', { name: "I'm interested in" });
      expect(strip).toHaveAttribute('id', 'services');
      const names = within(strip)
        .getAllByRole('listitem')
        .map((item) => item.textContent);
      expect(names).toEqual([
        'Personal training',
        'Gym membership',
        'Classes',
        'Nutrition plans',
        'Women-only hours',
      ]);
    });

    it('is the first section in the page menus', () => {
      expect(PAGE_SECTIONS[0]).toEqual({ id: 'services', labelKey: 'sections.services' });
    });
  });
});
