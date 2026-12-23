import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import i18n from '../../../i18n';
import { fetchGymInfo } from '../../../lib/api/gym';
import { submitLead } from '../../../lib/api/leads';
import { fetchOnlineCoaching } from '../../../lib/api/onlineCoaching';
import { queryKeys } from '../../../lib/api/queryKeys';
import gymMock from '../../../lib/mock/gym.json';
import mock from '../../../lib/mock/onlineCoaching.json';
import { gymInfoSchema } from '../../../lib/schemas/gym';
import { onlineCoachingSchema } from '../../../lib/schemas/onlineCoaching';
import { renderWithProviders } from '../../../test/render';
import { OnlineCoaching } from './OnlineCoaching';
import styles from './OnlineCoaching.module.css';

vi.mock('../../../lib/api/onlineCoaching', { spy: true });
vi.mock('../../../lib/api/leads', { spy: true });
vi.mock('../../../lib/api/gym', { spy: true });

const content = onlineCoachingSchema.parse(mock);
const gym = gymInfoSchema.parse(gymMock);
/** The text of each item, list by list: the benefits, then the steps (not the app badges). */
const listTexts = (section: HTMLElement) =>
  within(section)
    .getAllByRole('list')
    .slice(0, 2)
    .map((list) =>
      within(list)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    );

describe('OnlineCoaching', () => {
  beforeEach(async () => {
    vi.mocked(fetchOnlineCoaching).mockReset().mockResolvedValue(content);
    vi.mocked(submitLead).mockReset().mockResolvedValue();
    vi.mocked(fetchGymInfo).mockReset().mockResolvedValue(gym);
    await i18n.changeLanguage('en');
  });

  it.each([
    {
      language: 'en',
      eyebrow: 'Online coaching',
      heading: /^Train with us from anywhere\.$/,
      intro: /^Our coaches build your training and nutrition plan .* All you need is your phone\.$/,
      price: 'Starting from 1,500 EGP / month',
      benefits: [
        'Training plan made for youFor the gym or for home, every exercise on video in our app.',
        'Nutrition plan you can stick toBuilt around food you already eat, with simple portions.',
        'Weekly check-insYour coach reviews your progress and updates the plan.',
        'Your coach on WhatsAppQuestions answered, no waiting for your next session.',
      ],
      how: 'How it works',
      steps: [
        '1 Leave your name and number',
        '2 A coach calls you to learn your goal',
        '3 Get your plans and start',
      ],
      form: 'Talk to a coach',
    },
    {
      language: 'ar',
      eyebrow: 'أونلاين كوتشينج',
      heading: /^اتمرن معانا\sمن أي مكان\.$/,
      intro: /^الكوتشز بتوعنا بيعملولك .* كل اللي محتاجه موبايلك\.$/,
      price: 'ابتداءً من 1,500 ج.م / شهر',
      benefits: [
        'برنامج تمرين معمول مخصوص ليكفي الجيم أو في البيت، وكل تمرينة مشروحة بالفيديو على الأبلكيشن.',
        'نظام أكل تقدر تمشي عليهمن الأكل اللي انت متعود عليه، وبكميات سهلة.',
        'متابعة كل أسبوعالكوتش بيشوف تقدمك ويعدّل البرنامج.',
        'الكوتش معاك على واتسابأي سؤال بيترد عليه، من غير ما تستنى.',
      ],
      how: 'بنبدأ إزاي',
      steps: ['1 سيب اسمك ورقمك', '2 كوتش هيكلمك يعرف هدفك', '3 استلم برنامجك وابدأ'],
      form: 'كلّم كوتش',
    },
  ])('shows the shipped content ($language)', async (expected) => {
    await i18n.changeLanguage(expected.language);
    renderWithProviders(<OnlineCoaching />);
    const heading = await screen.findByRole('heading', { level: 2, name: expected.heading });
    const section = screen.getByRole('region', { name: expected.heading });
    expect(section).toHaveAttribute('id', 'online-coaching');
    expect(section).toContainElement(heading);
    expect(section).not.toHaveAttribute('aria-busy');
    expect(within(section).getByText(expected.eyebrow)).toBeInTheDocument();
    expect(within(section).getByText(expected.intro)).toBeInTheDocument();
    expect(section).toHaveTextContent(expected.price);
    expect(listTexts(section)).toEqual([expected.benefits, expected.steps]);
    expect(within(section).getByRole('list', { name: expected.how })).toBeInTheDocument();
    expect(within(section).getByRole('form', { name: expected.form })).toBeInTheDocument();
  });

  it('puts the form between the price and the benefits, the phone order', async () => {
    renderWithProviders(<OnlineCoaching />);
    const form = await screen.findByRole('form');
    const follows = (first: Node, second: Node) =>
      Boolean(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(follows(screen.getByText('Starting from'), form)).toBe(true);
    expect(follows(form, screen.getByText('Weekly check-ins'))).toBe(true);
  });

  it('follows the content data', async () => {
    vi.mocked(fetchOnlineCoaching).mockResolvedValue({
      ...content,
      monthlyPrice: 12000,
      benefits: content.benefits
        .slice(3)
        .map((benefit) => ({ ...benefit, title: { en: 'Changed', ar: 'متغير' } })),
      steps: content.steps.slice(1),
    });
    renderWithProviders(<OnlineCoaching />);
    const section = await screen.findByRole('region', { name: 'Train with us from anywhere.' });
    expect(section).toHaveTextContent('Starting from 12,000 EGP / month');
    expect(listTexts(section)).toEqual([
      [expect.stringMatching(/^Changed/)],
      ['1 A coach calls you to learn your goal', '2 Get your plans and start'],
    ]);
  });

  it.each([
    [
      'en',
      { name: 'Your name', phone: 'Phone number' },
      'Request a call',
      /on \u2066010 1234 5678\u2069\.$/,
      "I'm interested in online coaching.",
    ],
    [
      'ar',
      { name: 'اسمك', phone: 'رقم الموبايل' },
      'عايز حد يكلمني',
      /على \u2066010 1234 5678\u2069\.$/,
      'عندي اهتمام بـالأونلاين كوتشينج،',
    ],
  ] as const)(
    'hands over an online coaching lead (%s)',
    async (language, labels, submit, sent, message) => {
      await i18n.changeLanguage(language);
      renderWithProviders(<OnlineCoaching />);
      const form = await screen.findByRole('form');
      await userEvent.type(within(form).getByLabelText(labels.name), 'Ahmed');
      await userEvent.type(within(form).getByLabelText(labels.phone), '+20 10 1234 5678');
      await userEvent.click(within(form).getByRole('button', { name: submit }));
      expect(await screen.findByText(sent)).toBeInTheDocument();
      const whatsApp = await screen.findByRole('link', { name: /WhatsApp|واتساب/ });
      expect(new URL(whatsApp.getAttribute('href')!).searchParams.get('text')).toContain(message);
      expect(vi.mocked(submitLead).mock.calls).toEqual([
        [{ name: 'Ahmed', phone: '01012345678', interest: 'online-coaching', locale: language }],
      ]);
    },
  );

  it.each([
    ['en', 'How it works', 'Get the Point 1 coaching app'],
    ['ar', 'بنبدأ إزاي', 'نزّل أبلكيشن Point 1 للكوتشينج'],
  ])('shows the app badges under the steps (%s)', async (language, how, title) => {
    await i18n.changeLanguage(language);
    renderWithProviders(<OnlineCoaching />);
    const badges = await screen.findByRole('list', { name: title });
    expect(within(badges).getAllByRole('link')).toHaveLength(2);
    const steps = screen.getByRole('list', { name: how });
    expect(steps.compareDocumentPosition(badges)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it('has no app badges or title when no store link is set', async () => {
    vi.mocked(fetchGymInfo).mockResolvedValue({ ...gym, apps: {} });
    const { client } = renderWithProviders(<OnlineCoaching />);
    await screen.findByRole('form');
    await waitFor(() => expect(client.getQueryData(queryKeys.gymInfo)).toBeDefined());
    expect(screen.queryByText('Get the Point 1 coaching app')).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('holds the place of the app badges while gym info loads', async () => {
    let loaded!: (info: typeof gym) => void;
    vi.mocked(fetchGymInfo).mockReturnValue(new Promise((resolve) => (loaded = resolve)));
    const { container } = renderWithProviders(<OnlineCoaching />);
    await screen.findByRole('form');
    const held = () => container.getElementsByClassName(styles.appsLoading!);
    expect(held()).toHaveLength(1);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    await act(async () => loaded(gym));
    expect(await screen.findByRole('link', { name: /App Store/ })).toBeInTheDocument();
    expect(held()).toHaveLength(0);
  });

  it('keeps the section when gym info fails', async () => {
    vi.mocked(fetchGymInfo).mockRejectedValue(new Error('offline'));
    const { client } = renderWithProviders(<OnlineCoaching />);
    await screen.findByRole('form');
    await waitFor(() => expect(client.getQueryState(queryKeys.gymInfo)?.status).toBe('error'));
    expect(screen.getByRole('list', { name: 'How it works' })).toBeInTheDocument();
    expect(document.getElementsByClassName(styles.appsLoading!)).toHaveLength(0);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('holds its place while loading', () => {
    vi.mocked(fetchOnlineCoaching).mockReturnValue(new Promise(() => {}));
    renderWithProviders(<OnlineCoaching />);
    const section = screen.getByRole('region', { name: 'Online coaching' });
    expect(section).toHaveAttribute('aria-busy', 'true');
    expect(within(section).queryByRole('form')).not.toBeInTheDocument();
  });

  it('is left out when its content fails to load', async () => {
    vi.mocked(fetchOnlineCoaching).mockRejectedValue(new Error('offline'));
    const { container } = renderWithProviders(<OnlineCoaching />);
    await waitFor(() => expect(container).toBeEmptyDOMElement());
  });

  it('stays when a refetch fails but earlier content is still there', async () => {
    const { client } = renderWithProviders(<OnlineCoaching />);
    await screen.findByRole('form');
    vi.mocked(fetchOnlineCoaching).mockRejectedValue(new Error('offline'));
    await act(() => client.refetchQueries({ queryKey: queryKeys.onlineCoaching }));
    await waitFor(() =>
      expect(client.getQueryState(queryKeys.onlineCoaching)?.status).toBe('error'),
    );
    expect(screen.getByRole('form')).toBeInTheDocument();
  });
});
