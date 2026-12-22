import { act, fireEvent, screen, waitFor, within } from '@testing-library/react';
import i18n from '../../../i18n';
import { fetchMemberships } from '../../../lib/api/memberships';
import { fetchOffers } from '../../../lib/api/offers';
import { makeMemberships } from '../../../test/memberships';
import { dateFromToday, makeOffer } from '../../../test/offers';
import { renderWithProviders } from '../../../test/render';
import { OfferBar } from '../offers/OfferBar';
import { Memberships } from './Memberships';

vi.mock('../../../lib/api/memberships', { spy: true });
vi.mock('../../../lib/api/offers', { spy: true });

const messageOf = (link: Element) =>
  new URL(link.getAttribute('href') ?? '').searchParams.get('text');
const cards = async () => (await screen.findAllByRole('article')) as HTMLElement[];

describe('Memberships', () => {
  beforeEach(async () => {
    vi.mocked(fetchMemberships).mockReset().mockResolvedValue(makeMemberships());
    vi.mocked(fetchOffers).mockReset().mockResolvedValue([]);
    await i18n.changeLanguage('en');
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('with no live offer', () => {
    it('shows the heading, starting price, plans and perks', async () => {
      renderWithProviders(<Memberships />);
      const [oneMonth, threeMonths, oneYear] = (await cards()) as [
        HTMLElement,
        HTMLElement,
        HTMLElement,
      ];
      const section = screen.getByRole('region', { name: 'Pick your commitment.' });
      expect(section).toHaveAttribute('id', 'memberships');
      expect(within(section).getByText('Memberships')).toBeInTheDocument();
      expect(section).toHaveTextContent('Starting from 2,500 EGP');

      expect(within(oneMonth).getByRole('heading', { level: 3, name: '1 month' })).toBeVisible();
      expect(oneMonth).toHaveTextContent('2,500 EGP');
      expect(oneMonth).not.toHaveTextContent('/ month');
      expect(threeMonths).toHaveTextContent('6,000 EGP');
      expect(threeMonths).toHaveTextContent('2,000 EGP / month');
      expect(oneYear).toHaveTextContent('10,000 EGP');
      expect(oneYear).toHaveTextContent('833 EGP / month');
      expect(within(oneYear).getByText('Best value')).toBeInTheDocument();
      expect(within(threeMonths).queryByText('Best value')).toBeNull();

      expect(section).not.toHaveTextContent('Was');
      expect(section).not.toHaveTextContent('Limited-time offer');
      expect(screen.queryByRole('timer')).toBeNull();

      expect(
        screen.getByRole('heading', { level: 3, name: 'Every membership includes' }),
      ).toBeVisible();
      expect(screen.getByText('Unlimited InBody scans')).toBeInTheDocument();
      expect(screen.getByText('Track your body.')).toBeInTheDocument();
      expect(screen.getByText('Parking')).toBeInTheDocument();
    });

    it('opens WhatsApp in a new tab with a message naming the plan', async () => {
      renderWithProviders(<Memberships />);
      const [, threeMonths] = (await cards()) as [HTMLElement, HTMLElement];
      const link = await within(threeMonths).findByRole('link', {
        name: 'Ask about this plan: 3 months (opens in a new tab)',
      });
      expect(link).toHaveTextContent('Ask about this plan');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(messageOf(link)).toBe("Hi Point 1! I'd like to ask about the 3 months membership.");
    });

    it('follows the page language', async () => {
      await i18n.changeLanguage('ar');
      renderWithProviders(<Memberships />);
      const [oneMonth, threeMonths, oneYear] = (await cards()) as [
        HTMLElement,
        HTMLElement,
        HTMLElement,
      ];
      expect(screen.getByRole('heading', { level: 2, name: 'اختار اشتراكك.' })).toBeVisible();
      expect(screen.getByRole('region')).toHaveTextContent('ابتداءً من 2,500 ج.م');
      expect(threeMonths).toHaveTextContent('2,000 ج.م / شهر');
      expect(within(oneYear).getByText('أوفر باقة')).toBeInTheDocument();
      const link = await within(oneMonth).findByRole('link');
      expect(link).toHaveTextContent('اسأل عن الباقة دي');
      expect(messageOf(link)).toBe('أهلاً Point 1! حابب أسأل عن اشتراك شهر.');
      expect(screen.getByText('كل اشتراك فيه')).toBeInTheDocument();
    });

    it('follows the data: order, prices, best value, no perks', async () => {
      const { plans } = makeMemberships();
      vi.mocked(fetchMemberships).mockResolvedValue(
        makeMemberships({
          plans: [
            { ...plans[1]!, regularPrice: 6600, bestValue: true },
            { ...plans[0]!, regularPrice: 2200 },
          ],
          perks: [],
        }),
      );
      renderWithProviders(<Memberships />);
      const [first, second] = (await cards()) as [HTMLElement, HTMLElement];
      expect(first).toHaveTextContent('3 months');
      expect(first).toHaveTextContent('2,200 EGP / month');
      expect(within(first).getByText('Best value')).toBeInTheDocument();
      expect(second).toHaveTextContent('2,200 EGP');
      expect(screen.getByRole('region')).toHaveTextContent('Starting from 2,200 EGP');
      expect(screen.queryByText('Every membership includes')).toBeNull();
    });

    it('keeps its heading and place while the plans load', () => {
      vi.mocked(fetchMemberships).mockReturnValue(new Promise(() => {}));
      renderWithProviders(<Memberships />);
      const section = screen.getByRole('region', { name: 'Pick your commitment.' });
      expect(section).toHaveAttribute('aria-busy', 'true');
      expect(screen.queryByRole('article')).toBeNull();
    });

    it('renders nothing when the plans fail to load', async () => {
      vi.mocked(fetchMemberships).mockRejectedValue(new Error('x'));
      const { container } = renderWithProviders(<Memberships />);
      await waitFor(() => expect(container).toBeEmptyDOMElement());
    });
  });

  describe('with a live offer', () => {
    const winter = () =>
      makeOffer({
        endDate: '2099-12-31',
        plans: [
          {
            planId: '1-month',
            discount: { type: 'price', price: 2000 },
            bonusMonths: 0,
            bonusNeedsGroup: false,
          },
          {
            planId: '3-months',
            discount: { type: 'percent', percent: 50 },
            bonusMonths: 1,
            bonusNeedsGroup: true,
          },
        ],
      });

    beforeEach(() => {
      vi.mocked(fetchOffers).mockResolvedValue([winter()]);
    });

    it('shows the strip in place of "Starting from", with one section only', async () => {
      renderWithProviders(<Memberships />);
      expect(await screen.findByText('Limited-time offer · ends 31 December')).toBeInTheDocument();
      expect(screen.getByText('Winter offer')).toBeInTheDocument();
      expect(screen.getAllByRole('region')).toHaveLength(1);
      expect(screen.getByRole('region')).not.toHaveTextContent('Starting from');
      expect(screen.getByRole('timer')).toHaveTextContent(/^Time left: \d+ days/);
      expect(screen.queryByRole('tablist')).toBeNull();
      // The offer name is not a heading; the section's h2 stays the headline (research §7).
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Pick your commitment.');
    });

    it('shows was, saving, offer price and bonus on plans in the offer', async () => {
      renderWithProviders(<Memberships />);
      const [oneMonth, threeMonths] = (await cards()) as [HTMLElement, HTMLElement];
      expect(oneMonth).toHaveTextContent('Was 2,500 EGP · Save 20%');
      expect(oneMonth.querySelector('s')).toHaveTextContent('2,500 EGP');
      expect(oneMonth).toHaveTextContent('2,000 EGP');
      expect(oneMonth).not.toHaveTextContent('free');
      expect(threeMonths).toHaveTextContent('Was 6,000 EGP · Save 50%');
      expect(threeMonths).toHaveTextContent('3,000 EGP');
      expect(threeMonths).not.toHaveTextContent('/ month');
      expect(within(threeMonths).getByText('+1 month free when 2 join')).toBeInTheDocument();
      expect(screen.getByText('Bonus months need two people.')).toBeInTheDocument();
    });

    it('keeps a plan the offer skips at its regular price', async () => {
      renderWithProviders(<Memberships />);
      const [, , oneYear] = (await cards()) as [HTMLElement, HTMLElement, HTMLElement];
      expect(oneYear).toHaveTextContent('10,000 EGP');
      expect(oneYear).toHaveTextContent('833 EGP / month');
      expect(oneYear).not.toHaveTextContent('Was');
      expect(oneYear.querySelector('s')).toBeNull();
      expect(messageOf(await within(oneYear).findByRole('link'))).toBe(
        "Hi Point 1! I'd like to ask about the 1 year membership.",
      );
    });

    it('shows a bonus-only plan at its regular price with the chip', async () => {
      vi.mocked(fetchOffers).mockResolvedValue([
        makeOffer({
          endDate: '2099-12-31',
          plans: [
            {
              planId: '1-year',
              discount: { type: 'none' },
              bonusMonths: 2,
              bonusNeedsGroup: false,
            },
          ],
        }),
      ]);
      renderWithProviders(<Memberships />);
      const [, , oneYear] = (await cards()) as [HTMLElement, HTMLElement, HTMLElement];
      expect(oneYear).not.toHaveTextContent('Was');
      expect(oneYear).not.toHaveTextContent('/ month');
      expect(oneYear).toHaveTextContent('10,000 EGP');
      expect(within(oneYear).getByText('+2 months free')).toBeInTheDocument();
    });

    it('names the plan and the offer in the WhatsApp message', async () => {
      renderWithProviders(<Memberships />);
      const [, threeMonths] = (await cards()) as [HTMLElement, HTMLElement];
      expect(messageOf(await within(threeMonths).findByRole('link'))).toBe(
        "Hi Point 1! I'd like to ask about the 3 months membership with the Winter offer.",
      );
      expect(screen.queryByText(/Claim the offer/)).toBeNull();
    });

    it('hides the countdown boxes when the offer has them off', async () => {
      vi.mocked(fetchOffers).mockResolvedValue([
        makeOffer({ endDate: '2099-12-31', showCountdown: false }),
      ]);
      renderWithProviders(<Memberships />);
      expect(await screen.findByText('Limited-time offer · ends 31 December')).toBeInTheDocument();
      expect(screen.queryByRole('timer')).toBeNull();
    });

    it('follows the page language', async () => {
      await i18n.changeLanguage('ar');
      renderWithProviders(<Memberships />);
      const [oneMonth, threeMonths] = (await cards()) as [HTMLElement, HTMLElement];
      expect(screen.getByText('عرض لفترة محدودة · لحد 31 ديسمبر')).toBeInTheDocument();
      expect(screen.getByText('عرض الشتا')).toBeInTheDocument();
      expect(oneMonth).toHaveTextContent('بدل 2,500 ج.م · وفّر 20%');
      expect(within(threeMonths).getByText('+ شهر مجاني لو اشتركتوا اتنين')).toBeInTheDocument();
      expect(messageOf(await within(threeMonths).findByRole('link'))).toBe(
        'أهلاً Point 1! حابب أسأل عن اشتراك 3 شهور في عرض الشتا.',
      );
    });

    it('ignores an entry for an unknown plan or a "new price" above the regular price', async () => {
      vi.mocked(fetchOffers).mockResolvedValue([
        makeOffer({
          endDate: '2099-12-31',
          plans: [
            {
              planId: '6-months',
              discount: { type: 'none' },
              bonusMonths: 1,
              bonusNeedsGroup: false,
            },
            {
              planId: '1-month',
              discount: { type: 'price', price: 2600 },
              bonusMonths: 0,
              bonusNeedsGroup: false,
            },
          ],
        }),
      ]);
      renderWithProviders(<Memberships />);
      const list = await cards();
      expect(list).toHaveLength(3);
      expect(list[0]).toHaveTextContent('2,500 EGP');
      expect(list[0]).not.toHaveTextContent('2,600');
      expect(screen.getByRole('region')).not.toHaveTextContent('6-months');
    });
  });

  describe('with several live offers', () => {
    const soon = makeOffer({ id: 'winter', endDate: dateFromToday(5) });
    const later = makeOffer({
      id: 'couples',
      name: { en: 'Couples offer', ar: 'عرض الاتنين' },
      endDate: dateFromToday(30),
      terms: { en: 'Couples terms.', ar: 'شروط الاتنين.' },
      plans: [
        {
          planId: '1-year',
          discount: { type: 'percent', percent: 30 },
          bonusMonths: 0,
          bonusNeedsGroup: false,
        },
      ],
    });

    beforeEach(() => {
      vi.mocked(fetchOffers).mockResolvedValue([later, soon]);
    });

    it('shows a tab per offer in the strip, soonest end first and selected', async () => {
      renderWithProviders(<Memberships />);
      const tabs = await screen.findAllByRole('tab');
      expect(tabs.map((tab) => tab.textContent)).toEqual(['Winter offer', 'Couples offer']);
      expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByRole('tabpanel')).toHaveAccessibleName('Winter offer');
      expect(screen.getByRole('tabpanel')).toHaveAttribute('tabindex', '0');
      const plansId = screen.getByRole('list', { name: '' }).id;
      expect(tabs[0]?.getAttribute('aria-controls')).toContain(plansId);
    });

    it('switches strip, prices, terms and messages with the tab, by click and arrow keys', async () => {
      renderWithProviders(<Memberships />);
      const [first, second] = (await screen.findAllByRole('tab')) as [HTMLElement, HTMLElement];
      fireEvent.click(second);
      const [oneMonth, , oneYear] = (await cards()) as [HTMLElement, HTMLElement, HTMLElement];
      expect(screen.getByRole('tabpanel')).toHaveTextContent('Couples offer');
      expect(oneMonth).not.toHaveTextContent('Was');
      expect(oneYear).toHaveTextContent('Was 10,000 EGP · Save 30%');
      expect(oneYear).toHaveTextContent('7,000 EGP');
      expect(screen.getByText('Couples terms.')).toBeInTheDocument();
      expect(messageOf(within(oneYear).getByRole('link'))).toContain('Couples offer');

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
          <Memberships />
        </>,
      );
      const [, second] = (await screen.findAllByRole('tab')) as [HTMLElement, HTMLElement];
      fireEvent.click(second);
      expect(screen.getByRole('tabpanel')).toHaveTextContent('Couples offer');

      const see = screen.getByRole('link', { name: 'See the offer' });
      expect(see).toHaveAttribute('href', '#memberships');
      fireEvent.click(see);
      expect(screen.getAllByRole('tab')[0]).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByRole('tabpanel')).toHaveTextContent('Winter offer');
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
    const newYear = makeOffer({
      id: 'new-year',
      name: { en: 'New year offer', ar: 'عرض السنة الجديدة' },
      startDate: '2027-01-01',
      endDate: '2027-01-31',
    });

    beforeEach(() => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
      vi.setSystemTime(new Date('2026-12-31T21:59:55Z'));
    });

    it('ticks the countdown every second', async () => {
      vi.mocked(fetchOffers).mockResolvedValue([winter]);
      renderWithProviders(<Memberships />);
      await screen.findByText('Winter offer');
      const boxes = () => screen.getByRole('timer').nextElementSibling?.textContent;
      const before = boxes();
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1000);
      });
      expect(boxes()).not.toBe(before);
    });

    it('returns to regular prices when the last live offer ends, without a reload', async () => {
      vi.mocked(fetchOffers).mockResolvedValue([winter]);
      renderWithProviders(<Memberships />);
      const [oneMonth] = (await cards()) as [HTMLElement];
      expect(oneMonth).toHaveTextContent('Was');

      await act(async () => {
        await vi.advanceTimersByTimeAsync(6000);
      });
      expect(screen.queryByText('Winter offer')).toBeNull();
      expect(screen.queryByText('Bonus months need two people.')).toBeNull();
      expect(screen.getByRole('region')).toHaveTextContent('Starting from 2,500 EGP');
      const [after] = screen.getAllByRole('article') as [HTMLElement];
      expect(after).not.toHaveTextContent('Was');
      expect(after.querySelector('s')).toBeNull();
    });

    it('lets the next offer take over when the selected one ends', async () => {
      vi.mocked(fetchOffers).mockResolvedValue([winter, january]);
      renderWithProviders(<Memberships />);
      expect(await screen.findAllByRole('tab')).toHaveLength(2);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(6000);
      });
      expect(screen.queryByRole('tablist')).toBeNull();
      expect(screen.getByText('January offer')).toBeInTheDocument();
    });

    it('switches to an offer that starts while the page is open', async () => {
      vi.mocked(fetchOffers).mockResolvedValue([newYear]);
      renderWithProviders(<Memberships />);
      await screen.findByText('Starting from');
      await act(async () => {
        await vi.advanceTimersByTimeAsync(6000);
      });
      expect(screen.getByText('New year offer')).toBeInTheDocument();
      expect(screen.queryByText('Starting from')).toBeNull();
    });

    it('re-checks when the page becomes visible again', async () => {
      vi.mocked(fetchOffers).mockResolvedValue([newYear]);
      renderWithProviders(<Memberships />);
      await screen.findByText('Starting from');
      // A sleeping phone: the clock jumps without timers firing.
      vi.setSystemTime(new Date('2027-01-02T08:00:00Z'));
      act(() => {
        document.dispatchEvent(new Event('visibilitychange'));
      });
      expect(screen.getByText('New year offer')).toBeInTheDocument();
    });
  });
});
