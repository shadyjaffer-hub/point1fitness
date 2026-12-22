import {
  countdownParts,
  isDiscounted,
  liveOffers,
  nextBoundary,
  offerPrice,
  offerStatus,
  offerWindow,
  studioMidnight,
} from './offers';
import type { Offer } from './schemas/offers';

const iso = (ms: number) => new Date(ms).toISOString();

function offer(id: string, startDate: string, endDate: string): Offer {
  return {
    id,
    name: { en: id, ar: id },
    startDate,
    endDate,
    barText: { en: 'x', ar: 'x' },
    showCountdown: false,
    terms: { en: 'x', ar: 'x' },
    plans: [
      {
        id: 'p',
        name: { en: 'p', ar: 'p' },
        regularPrice: 100,
        discount: { type: 'none' },
        bonusMonths: 0,
        bonusNeedsGroup: false,
      },
    ],
  };
}

describe('studioMidnight', () => {
  it('uses +02:00 in winter', () => {
    expect(iso(studioMidnight('2026-12-01'))).toBe('2026-11-30T22:00:00.000Z');
  });

  it('uses +03:00 in summer (daylight saving)', () => {
    expect(iso(studioMidnight('2026-07-15'))).toBe('2026-07-14T21:00:00.000Z');
  });

  it('adds days across a month end', () => {
    expect(iso(studioMidnight('2026-12-31', 1))).toBe('2026-12-31T22:00:00.000Z');
  });

  it('starts a day whose midnight is skipped by the spring change at its first instant', () => {
    // Egypt moves clocks 00:00 → 01:00 on the last Friday of April (2026-04-24).
    const start = studioMidnight('2026-04-24');
    expect(iso(start)).toBe('2026-04-23T22:00:00.000Z');
    expect(start).toBeLessThan(studioMidnight('2026-04-25'));
  });
});

describe('offerWindow and offerStatus', () => {
  const winter = offer('winter', '2026-12-01', '2026-12-31');
  const { startsAt, endsAt } = offerWindow(winter);

  it('runs from the start date to the end of the end date, Cairo time', () => {
    expect(iso(startsAt)).toBe('2026-11-30T22:00:00.000Z');
    expect(iso(endsAt)).toBe('2026-12-31T22:00:00.000Z');
  });

  it.each([
    [startsAt - 1, 'scheduled'],
    [startsAt, 'live'],
    [endsAt - 1, 'live'],
    [endsAt, 'ended'],
  ] as const)('at %s is %s', (now, status) => {
    expect(offerStatus(winter, now)).toBe(status);
  });

  it('treats a one-day offer as live for that whole day', () => {
    const day = offer('day', '2026-12-25', '2026-12-25');
    expect(offerWindow(day).endsAt - offerWindow(day).startsAt).toBe(86_400_000);
  });
});

describe('liveOffers', () => {
  const now = Date.parse('2026-12-22T10:00:00Z');

  it('keeps only live offers, soonest end first, ties in data order', () => {
    const list = [
      offer('late', '2026-12-01', '2027-01-15'),
      offer('ended', '2026-11-01', '2026-11-30'),
      offer('soon-a', '2026-12-10', '2026-12-31'),
      offer('scheduled', '2027-02-18', '2027-03-19'),
      offer('soon-b', '2026-12-20', '2026-12-31'),
    ];
    expect(liveOffers(list, now).map((o) => o.id)).toEqual(['soon-a', 'soon-b', 'late']);
    expect(liveOffers(list, now)[0]?.endsAt).toBe(Date.parse('2026-12-31T22:00:00Z'));
  });

  it('returns nothing when no offer is live', () => {
    expect(liveOffers([offer('ended', '2026-11-01', '2026-11-30')], now)).toEqual([]);
  });
});

describe('nextBoundary', () => {
  const now = Date.parse('2026-12-22T10:00:00Z');

  it('is the soonest future start or end', () => {
    const list = [offer('a', '2026-12-01', '2026-12-31'), offer('b', '2026-12-24', '2027-01-31')];
    expect(iso(nextBoundary(list, now) ?? 0)).toBe('2026-12-23T22:00:00.000Z');
  });

  it('is undefined when every offer has ended', () => {
    expect(nextBoundary([offer('a', '2026-11-01', '2026-11-30')], now)).toBeUndefined();
  });
});

describe('offerPrice', () => {
  it('uses a new price', () => {
    const plan = { regularPrice: 2500, discount: { type: 'price', price: 2000 } } as const;
    expect(offerPrice(plan)).toBe(2000);
    expect(isDiscounted(plan)).toBe(true);
  });

  it('takes a percentage off, rounded to whole pounds', () => {
    expect(offerPrice({ regularPrice: 2500, discount: { type: 'percent', percent: 15 } })).toBe(
      2125,
    );
    expect(offerPrice({ regularPrice: 999, discount: { type: 'percent', percent: 33 } })).toBe(669);
  });

  it('keeps the regular price with no discount', () => {
    const plan = { regularPrice: 2500, discount: { type: 'none' } } as const;
    expect(offerPrice(plan)).toBe(2500);
    expect(isDiscounted(plan)).toBe(false);
  });
});

describe('countdownParts', () => {
  const end = Date.parse('2026-12-31T22:00:00Z');

  it('splits the time left, rounding part seconds up', () => {
    const now = end - ((16 * 24 + 1) * 3600 + 45 * 60 + 4) * 1000;
    expect(countdownParts(end, now)).toEqual({ days: 16, hours: 1, minutes: 45, seconds: 4 });
    expect(countdownParts(end, now + 300).seconds).toBe(4);
    expect(countdownParts(end, now - 300).seconds).toBe(5);
    expect(countdownParts(end, end - 1)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 1 });
  });

  it('counts past 99 days', () => {
    expect(countdownParts(end, end - 120 * 86_400_000).days).toBe(120);
  });

  it('never goes negative', () => {
    expect(countdownParts(end, end + 5000)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });
});
