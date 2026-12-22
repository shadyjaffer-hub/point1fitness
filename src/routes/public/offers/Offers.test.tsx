import { act, fireEvent, screen, within } from '@testing-library/react';
import i18n from '../../../i18n';
import { fetchOffers } from '../../../lib/api/offers';
import { dateFromToday, makeOffer } from '../../../test/offers';
import { renderWithProviders } from '../../../test/render';
import { OfferBar } from './OfferBar';
import { Offers } from './Offers';

vi.mock('../../../lib/api/offers', { spy: true });

const messageOf = (link: string | null) => new URL(link ?? '').searchParams.get('text');

describe('Offers', () => {
  beforeEach(async () => {
    vi.mocked(fetchOffers).mockReset().mockResolvedValue([makeOffer()]);
    await i18n.changeLanguage('en');
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows a live offer: end date, name, plans, prices, bonus, terms', async () => {
    const offer = makeOffer({ endDate: '2099-12-31' });
    vi.mocked(fetchOffers).mockResolvedValue([offer]);
    renderWithProviders(<Offers />);

    const heading = await screen.findByRole('heading', { level: 2, name: 'Winter offer' });
    const section = screen.getByRole('region', { name: 'Winter offer' });
    expect(section).toHaveAttribute('id', 'offers');
    expect(heading).toBeInTheDocument();
    expect(within(section).getByText('Limited-time offer · Ends 31 December')).toBeInTheDocument();
    expect(within(section).queryByRole('tablist')).toBeNull();

    const cards = within(section).getAllByRole('article');
    expect(cards).toHaveLength(2);
    const [oneMonth, threeMonths] = cards as [HTMLElement, HTMLElement];
    expect(
      within(oneMonth).getByRole('heading', { level: 3, name: '1 month' }),
    ).toBeInTheDocument();
    expect(oneMonth).toHaveTextContent('Was 2,500 EGP');
    expect(oneMonth.querySelector('s')).toHaveTextContent('2,500 EGP');
    expect(oneMonth).toHaveTextContent('2,000 EGP');
    expect(oneMonth).not.toHaveTextContent('free');
    expect(threeMonths).toHaveTextContent('3,000 EGP');
    expect(within(threeMonths).getByText('+1 month free when 2 join')).toBeInTheDocument();
    expect(within(section).getByText('Bonus months need two people.')).toBeInTheDocument();
  });

  it('works out % off and no discount, and words bonus months', async () => {
    const [plan] = makeOffer().plans as [ReturnType<typeof makeOffer>['plans'][number]];
    vi.mocked(fetchOffers).mockResolvedValue([
      makeOffer({
        plans: [
          { ...plan, id: 'a', discount: { type: 'percent', percent: 15 } },
          { ...plan, id: 'b', discount: { type: 'none' }, bonusMonths: 2, bonusNeedsGroup: false },
        ],
      }),
    ]);
    renderWithProviders(<Offers />);
    const [percent, none] = (await screen.findAllByRole('article')) as [HTMLElement, HTMLElement];
    expect(percent).toHaveTextContent('Was 2,500 EGP');
    expect(percent).toHaveTextContent('2,125 EGP');
    expect(none.querySelector('s')).toBeNull();
    expect(none).not.toHaveTextContent('Was');
    expect(none).toHaveTextContent('2,500 EGP');
    expect(within(none).getByText('+2 months free')).toBeInTheDocument();
  });

  it('opens WhatsApp in a new tab with a message naming the offer', async () => {
    renderWithProviders(<Offers />);
    const link = await screen.findByRole('link', { name: /Claim the offer on WhatsApp/ });
    expect(link).toHaveAttribute('target', '_blank');
    expect(messageOf(link.getAttribute('href'))).toBe(
      "Hi Point 1! I'd like to claim the Winter offer.",
    );
  });

  it('follows the page language', async () => {
    await i18n.changeLanguage('ar');
    vi.mocked(fetchOffers).mockResolvedValue([makeOffer({ endDate: '2099-12-31' })]);
    renderWithProviders(<Offers />);
    expect(await screen.findByRole('heading', { level: 2, name: 'عرض الشتا' })).toBeInTheDocument();
    expect(screen.getByText('عرض لفترة محدودة · لحد 31 ديسمبر')).toBeInTheDocument();
    const [oneMonth, threeMonths] = screen.getAllByRole('article') as [HTMLElement, HTMLElement];
    expect(oneMonth).toHaveTextContent('بدل 2,500 ج.م');
    expect(within(threeMonths).getByText('+ شهر مجاني لو اشتركتوا اتنين')).toBeInTheDocument();
    const link = await screen.findByRole('link', { name: /احجز العرض على واتساب/ });
    expect(messageOf(link.getAttribute('href'))).toContain('عرض الشتا');
  });

  it('shows the countdown boxes only when the offer has them on', async () => {
    const { unmount } = renderWithProviders(<Offers />);
    await screen.findByRole('heading', { level: 2 });
    expect(screen.getByRole('timer')).toHaveTextContent(/^Time left: \d+ days/);
    unmount();

    vi.mocked(fetchOffers).mockResolvedValue([makeOffer({ showCountdown: false })]);
    renderWithProviders(<Offers />);
    await screen.findByRole('heading', { level: 2 });
    expect(screen.queryByRole('timer')).toBeNull();
  });

  it.each([
    ['no offers exist', () => vi.mocked(fetchOffers).mockResolvedValue([])],
    [
      'the only offer has ended',
      () =>
        vi
          .mocked(fetchOffers)
          .mockResolvedValue([
            makeOffer({ startDate: dateFromToday(-20), endDate: dateFromToday(-3) }),
          ]),
    ],
    [
      'the only offer is scheduled',
      () =>
        vi
          .mocked(fetchOffers)
          .mockResolvedValue([
            makeOffer({ startDate: dateFromToday(3), endDate: dateFromToday(20) }),
          ]),
    ],
    ['the offers fail to load', () => vi.mocked(fetchOffers).mockRejectedValue(new Error('x'))],
  ])('renders nothing when %s', async (_label, arrange) => {
    arrange();
    const { container } = renderWithProviders(<Offers />);
    await act(async () => {
      await Promise.resolve();
    });
    expect(container).toBeEmptyDOMElement();
  });

  describe('with several live offers', () => {
    const soon = makeOffer({ id: 'winter', endDate: dateFromToday(5) });
    const later = makeOffer({
      id: 'couples',
      name: { en: 'Couples offer', ar: 'عرض الاتنين' },
      endDate: dateFromToday(30),
    });

    beforeEach(() => {
      vi.mocked(fetchOffers).mockResolvedValue([later, soon]);
    });

    it('shows a tab per offer, soonest end first and selected', async () => {
      renderWithProviders(<Offers />);
      const tabs = await screen.findAllByRole('tab');
      expect(tabs.map((tab) => tab.textContent)).toEqual(['Winter offer', 'Couples offer']);
      expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByRole('tabpanel')).toHaveAccessibleName('Winter offer');
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Winter offer');
    });

    it('switches offers by click and arrow keys, mirrored in Arabic', async () => {
      renderWithProviders(<Offers />);
      const [first, second] = (await screen.findAllByRole('tab')) as [HTMLElement, HTMLElement];
      fireEvent.click(second);
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Couples offer');
      expect(messageOf(screen.getByRole('link').getAttribute('href'))).toContain('Couples offer');

      fireEvent.keyDown(second, { key: 'ArrowRight' }); // wraps to the first
      expect(first).toHaveAttribute('aria-selected', 'true');
      expect(first).toHaveFocus();
      fireEvent.keyDown(first, { key: 'End' });
      expect(second).toHaveAttribute('aria-selected', 'true');

      await act(() => i18n.changeLanguage('ar'));
      fireEvent.keyDown(second, { key: 'ArrowLeft' }); // next in RTL: wraps to the first
      expect(screen.getAllByRole('tab')[0]).toHaveAttribute('aria-selected', 'true');
    });

    it('selects the soonest offer again when the bar\'s "See the offer" is clicked', async () => {
      renderWithProviders(
        <>
          <OfferBar />
          <Offers />
        </>,
      );
      const [, second] = (await screen.findAllByRole('tab')) as [HTMLElement, HTMLElement];
      fireEvent.click(second);
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Couples offer');

      fireEvent.click(screen.getByRole('link', { name: 'See the offer' }));
      expect(screen.getAllByRole('tab')[0]).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Winter offer');
    });
  });

  describe('as time passes', () => {
    // Winter ends at 00:00 Cairo on 1 January 2027 = 22:00 UTC on 31 December.
    const winter = makeOffer({ id: 'winter', startDate: '2026-12-01', endDate: '2026-12-31' });
    const january = makeOffer({
      id: 'january',
      name: { en: 'January offer', ar: 'عرض يناير' },
      startDate: '2026-12-15',
      endDate: '2027-01-31',
    });

    beforeEach(() => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
      vi.setSystemTime(new Date('2026-12-31T21:59:55Z'));
    });

    it('ticks the countdown every second', async () => {
      vi.mocked(fetchOffers).mockResolvedValue([winter]);
      renderWithProviders(<Offers />);
      await screen.findByRole('heading', { level: 2 });
      const boxes = () => screen.getByRole('timer').nextElementSibling?.textContent;
      const before = boxes();
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1000);
      });
      expect(boxes()).not.toBe(before);
    });

    it('removes an offer at its end without a reload, and the next one takes over', async () => {
      vi.mocked(fetchOffers).mockResolvedValue([winter, january]);
      renderWithProviders(<Offers />);
      expect(await screen.findAllByRole('tab')).toHaveLength(2);
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Winter offer');

      await act(async () => {
        await vi.advanceTimersByTimeAsync(6000);
      });
      expect(screen.queryByRole('tablist')).toBeNull();
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('January offer');
    });

    it('disappears entirely when the last live offer ends', async () => {
      vi.mocked(fetchOffers).mockResolvedValue([winter]);
      const { container } = renderWithProviders(<Offers />);
      await screen.findByRole('heading', { level: 2 });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(6000);
      });
      expect(container).toBeEmptyDOMElement();
    });
  });
});
