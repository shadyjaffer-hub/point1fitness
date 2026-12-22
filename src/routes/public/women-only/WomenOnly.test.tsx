import { screen, waitFor, within } from '@testing-library/react';
import i18n from '../../../i18n';
import { fetchGymInfo } from '../../../lib/api/gym';
import { queryKeys } from '../../../lib/api/queryKeys';
import gym from '../../../lib/mock/gym.json';
import { gymInfoSchema, type Weekday, type WomenOnlySession } from '../../../lib/schemas/gym';
import { renderWithProviders } from '../../../test/render';
import { WomenOnly } from './WomenOnly';

vi.mock('../../../lib/api/gym', { spy: true });

const info = gymInfoSchema.parse(gym);
const withSessions = (womenOnlyHours: WomenOnlySession[]) =>
  vi.mocked(fetchGymInfo).mockResolvedValue({ ...info, womenOnlyHours });

const WEEK: Weekday[] = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'];
const session = (days: number, starts = '09:00'): WomenOnlySession => ({
  weekdays: WEEK.slice(0, days),
  starts,
  ends: '22:00',
});

describe('WomenOnly', () => {
  beforeEach(async () => {
    vi.mocked(fetchGymInfo).mockReset().mockResolvedValue(info);
    await i18n.changeLanguage('en');
  });

  describe('the hours (US1)', () => {
    it.each([
      {
        language: 'en',
        name: /^The whole gym\.\sJust for you\.$/,
        eyebrow: 'Women-only hours',
        weekly: 'Every week',
        items: ['Sat · Sun · Tue5 PM – 8 PM', 'Mon · Wed · Thu9 AM – 1 PM'],
        intro:
          'Six sessions a week when the whole studio is reserved for women: mornings and evenings. Same equipment, women coaches and staff, your own time.',
      },
      {
        language: 'ar',
        name: /^الجيم كله\sليكي وبس\.$/,
        eyebrow: 'مواعيد السيدات',
        weekly: 'كل أسبوع',
        items: [
          'السبت · الحد · التلاتمن 5 العصر لـ 8 بالليل',
          'الاتنين · الأربع · الخميسمن 9 الصبح لـ 1 الضهر',
        ],
        intro:
          '6 مرات في الأسبوع الاستوديو كله بيبقى للسيدات بس، الصبح وبالليل. نفس الأجهزة، كوتشز وفريق كله سيدات، ووقتك انتي.',
      },
    ])('shows the shipped sessions in order ($language)', async (expected) => {
      await i18n.changeLanguage(expected.language);
      renderWithProviders(<WomenOnly />);
      const list = await screen.findByRole('list', { name: expected.weekly });
      expect(
        within(list)
          .getAllByRole('listitem')
          .map((item) => item.textContent),
      ).toEqual(expected.items);
      const section = screen.getByRole('region', { name: expected.name });
      expect(section).toHaveAttribute('id', 'women-only');
      expect(section).not.toHaveAttribute('aria-busy');
      expect(within(section).getByRole('heading', { level: 2 })).toBeInTheDocument();
      expect(within(section).getByText(expected.eyebrow)).toBeInTheDocument();
      expect(within(section).getByText(expected.intro)).toBeInTheDocument();
    });

    it.each([
      [1, [session(1)], 'One session a week when', 'مرة واحدة في الأسبوع'],
      [2, [session(2)], 'Two sessions a week when', 'مرتين في الأسبوع'],
      [3, [session(3)], 'Three sessions a week when', '3 مرات في الأسبوع'],
      [6, [session(6)], 'Six sessions a week when', '6 مرات في الأسبوع'],
      [10, [session(7), session(3, '17:00')], 'Ten sessions a week when', '10 مرات في الأسبوع'],
      [11, [session(7), session(4, '17:00')], '11 sessions a week when', '11 مرة في الأسبوع'],
    ])('counts %i a week in both languages', async (_count, sessions, english, arabic) => {
      withSessions(sessions);
      const { unmount } = renderWithProviders(<WomenOnly />);
      expect(await screen.findByText((text) => text.startsWith(english))).toBeInTheDocument();
      unmount();
      await i18n.changeLanguage('ar');
      renderWithProviders(<WomenOnly />);
      expect(await screen.findByText((text) => text.startsWith(arabic))).toBeInTheDocument();
    });

    it.each([
      ['one', [session(3)], 'for women: mornings.', 'بس، الصبح.'],
      [
        'three',
        [session(1, '18:00'), session(1, '14:30'), session(1)],
        'for women: mornings, afternoons and evenings.',
        'بس، الصبح وبعد الضهر وبالليل.',
      ],
    ])('names %s time(s) of day', async (_label, sessions, english, arabic) => {
      withSessions(sessions);
      const { unmount } = renderWithProviders(<WomenOnly />);
      expect(await screen.findByText((text) => text.includes(english))).toBeInTheDocument();
      unmount();
      await i18n.changeLanguage('ar');
      renderWithProviders(<WomenOnly />);
      expect(await screen.findByText((text) => text.includes(arabic))).toBeInTheDocument();
    });
  });

  describe('states', () => {
    it('keeps its heading and place while gym info loads', () => {
      vi.mocked(fetchGymInfo).mockReturnValue(new Promise(() => {}));
      renderWithProviders(<WomenOnly />);
      expect(screen.getByRole('region', { name: /^The whole gym/ })).toHaveAttribute(
        'aria-busy',
        'true',
      );
      expect(screen.queryByRole('list')).toBeNull();
      expect(screen.queryByRole('link')).toBeNull();
    });

    it.each([
      ['there are no sessions', () => withSessions([])],
      [
        'gym info fails to load',
        () => vi.mocked(fetchGymInfo).mockRejectedValue(new Error('offline')),
      ],
    ])('is not on the page when %s', async (_label, arrange) => {
      arrange();
      renderWithProviders(<WomenOnly />);
      await waitFor(() => expect(screen.queryByRole('region')).toBeNull());
    });

    it('stays when a refetch fails', async () => {
      const { client } = renderWithProviders(<WomenOnly />);
      await screen.findByRole('list');
      vi.mocked(fetchGymInfo).mockRejectedValue(new Error('offline'));
      await client.refetchQueries({ queryKey: queryKeys.gymInfo });
      await waitFor(() => expect(client.getQueryState(queryKeys.gymInfo)?.status).toBe('error'));
      expect(screen.getAllByRole('listitem')).toHaveLength(2);
    });
  });

  describe('the WhatsApp button (US2)', () => {
    it.each([
      [
        'en',
        'Ask about women-only hours (opens in a new tab)',
        "Hi Point 1! I'm interested in the women-only hours. Can you tell me more?",
      ],
      [
        'ar',
        `اسألي عن مواعيد السيدات ${i18n.t('newTab', { lng: 'ar' })}`,
        'أهلاً Point 1! عندي اهتمام بـمواعيد السيدات، ممكن تفاصيل أكتر؟',
      ],
    ])('asks the studio about the hours (%s)', async (language, name, message) => {
      await i18n.changeLanguage(language);
      renderWithProviders(<WomenOnly />);
      const link = await screen.findByRole('link', { name });
      const url = new URL(link.getAttribute('href') ?? '');
      expect(`${url.origin}${url.pathname}`).toBe(`https://wa.me/${info.whatsapp}`);
      expect(url.searchParams.get('text')).toBe(message);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('never suggests booking or a membership is needed (FR-007)', async () => {
      renderWithProviders(<WomenOnly />);
      await screen.findByRole('list');
      expect(screen.getByRole('region')).not.toHaveTextContent(/book|member/i);
    });
  });
});
