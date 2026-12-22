import { act, screen, waitFor } from '@testing-library/react';
import i18n from '../../../i18n';
import { fetchMemberships } from '../../../lib/api/memberships';
import { fetchOffers } from '../../../lib/api/offers';
import { dateFromToday, makeOffer } from '../../../test/offers';
import { renderWithProviders } from '../../../test/render';
import { OfferBar } from './OfferBar';

vi.mock('../../../lib/api/offers', { spy: true });
vi.mock('../../../lib/api/memberships', { spy: true });

describe('OfferBar', () => {
  beforeEach(async () => {
    vi.mocked(fetchOffers).mockReset().mockResolvedValue([makeOffer()]);
    vi.mocked(fetchMemberships).mockRestore();
    await i18n.changeLanguage('en');
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows the offer name, line, countdown and a link to the section', async () => {
    renderWithProviders(<OfferBar />);
    expect(await screen.findByText('Winter offer')).toBeInTheDocument();
    expect(screen.getByText('Save up to 50% on memberships')).toBeInTheDocument();
    expect(screen.getByRole('timer')).toHaveTextContent(/^ends in \d+d \d\d:\d\d:\d\d$/);
    expect(screen.getByRole('link', { name: 'See the offer' })).toHaveAttribute(
      'href',
      '#memberships',
    );
  });

  it('shows the exact time left', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    // 16 days, 1 h 45 min 4 s before 00:00 Cairo on 1 January 2027 (22:00 UTC, 31 December).
    vi.setSystemTime(
      new Date(Date.parse('2026-12-31T22:00:00Z') - ((16 * 24 + 1) * 3600 + 45 * 60 + 4) * 1000),
    );
    vi.mocked(fetchOffers).mockResolvedValue([
      makeOffer({ startDate: '2026-12-01', endDate: '2026-12-31' }),
    ]);
    renderWithProviders(<OfferBar />);
    expect(await screen.findByRole('timer')).toHaveTextContent('ends in 16d 01:45:04');
  });

  it('shows the end date instead when the countdown is off', async () => {
    vi.mocked(fetchOffers).mockResolvedValue([
      makeOffer({ showCountdown: false, endDate: '2099-12-31' }),
    ]);
    renderWithProviders(<OfferBar />);
    expect(await screen.findByText('ends 31 December')).toBeInTheDocument();
    expect(screen.queryByRole('timer')).toBeNull();
  });

  it('shows the offer ending soonest when several are live', async () => {
    vi.mocked(fetchOffers).mockResolvedValue([
      makeOffer({ id: 'later', name: { en: 'Later', ar: 'بعدين' }, endDate: dateFromToday(30) }),
      makeOffer({ id: 'soon', name: { en: 'Soon', ar: 'قريب' }, endDate: dateFromToday(5) }),
    ]);
    renderWithProviders(<OfferBar />);
    expect(await screen.findByText('Soon')).toBeInTheDocument();
    expect(screen.queryByText('Later')).toBeNull();
  });

  it('follows the page language', async () => {
    await i18n.changeLanguage('ar');
    renderWithProviders(<OfferBar />);
    expect(await screen.findByText('عرض الشتا')).toBeInTheDocument();
    expect(screen.getByRole('timer')).toHaveTextContent(/^العرض بيخلص بعد \d+ يوم \d\d:\d\d:\d\d$/);
    expect(screen.getByRole('link', { name: 'شوف العرض' })).toBeInTheDocument();
  });

  it('disappears on return to the page when its end passed while timers were paused', async () => {
    // A phone asleep or a tab in the background: the clock moves on, timers don't fire.
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-31T21:50:00Z')); // 23:50 Cairo, the offer's last day
    vi.mocked(fetchOffers).mockResolvedValue([
      makeOffer({ startDate: '2026-12-01', endDate: '2026-12-31' }),
    ]);
    renderWithProviders(<OfferBar />);
    await act(() => vi.advanceTimersByTimeAsync(0));
    expect(screen.getByText('Winter offer')).toBeInTheDocument();

    vi.setSystemTime(new Date('2026-12-31T22:10:00Z')); // 00:10, no timer has run
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(screen.queryByText('Winter offer')).not.toBeInTheDocument();
  });

  it('renders nothing when no offer is live', async () => {
    vi.mocked(fetchOffers).mockResolvedValue([
      makeOffer({ startDate: dateFromToday(-20), endDate: dateFromToday(-3) }),
    ]);
    const { container } = renderWithProviders(<OfferBar />);
    await act(async () => {
      await Promise.resolve();
    });
    expect(container).toBeEmptyDOMElement();
  });

  it('hides once the plans data fails, since the Memberships section is then not on the page', async () => {
    vi.mocked(fetchMemberships).mockRejectedValue(new Error('offline'));
    const { container } = renderWithProviders(<OfferBar />);
    // Settle both queries before asserting, so "empty" can't just mean "not loaded yet".
    await waitFor(() => expect(fetchMemberships).toHaveBeenCalled());
    await waitFor(() => expect(fetchOffers).toHaveBeenCalled());
    await act(async () => {
      await vi.mocked(fetchMemberships).mock.results[0]?.value.catch(() => {});
      await vi.mocked(fetchOffers).mock.results[0]?.value;
    });
    expect(container).toBeEmptyDOMElement();
  });
});
