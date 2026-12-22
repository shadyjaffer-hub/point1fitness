import type { Offer, OfferDiscount } from './schemas/offers';

/**
 * Offer timing and prices (specs/005-offers/data-model.md → Derived, research §1–§4, §6).
 * Pure functions, no React: the same rules can run server-side later.
 */

/** The studio's time zone. Offer dates are calendar days here, whatever the visitor's zone. */
export const STUDIO_TIME_ZONE = 'Africa/Cairo';

const DAY_MS = 86_400_000;

const zoneParts = new Intl.DateTimeFormat('en-US', {
  timeZone: STUDIO_TIME_ZONE,
  hourCycle: 'h23',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
  second: 'numeric',
});

/** The studio zone's offset from UTC at an instant, in ms (e.g. +2 h in winter, +3 h in summer). */
function zoneOffset(instant: number): number {
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    Number(zoneParts.formatToParts(instant).find((p) => p.type === type)?.value);
  const wallClockAsUtc = Date.UTC(
    part('year'),
    part('month') - 1,
    part('day'),
    part('hour'),
    part('minute'),
    part('second'),
  );
  return wallClockAsUtc - Math.floor(instant / 1000) * 1000;
}

/**
 * The instant of 00:00 in the studio's zone on a calendar date ("YYYY-MM-DD"), with `addDays`
 * days added. Corrects for the zone's offset at that moment, so daylight saving (Egypt, since
 * 2023) is handled. If midnight is skipped by a clock change, returns the first instant of the day.
 */
export function studioMidnight(date: string, addDays = 0): number {
  const [year = 0, month = 0, day = 0] = date.split('-').map(Number);
  const wallClock = Date.UTC(year, month - 1, day) + addDays * DAY_MS;
  let instant = wallClock - zoneOffset(wallClock);
  // A second pass settles it when the first guess fell on the other side of an offset change.
  instant = wallClock - zoneOffset(instant);
  // Skipped midnight (clocks jump 00:00 → 01:00): the instant found reads as the previous day's
  // 23:00; the day really starts an hour later. Step forward to the first instant on the date.
  const offsetAfter = zoneOffset(instant);
  if (instant + offsetAfter < wallClock) instant = wallClock - offsetAfter;
  return instant;
}

/** When an offer runs: [startsAt, endsAt), UTC ms. The end date is inclusive, so endsAt is the next day's midnight. */
export function offerWindow(offer: Pick<Offer, 'startDate' | 'endDate'>): {
  startsAt: number;
  endsAt: number;
} {
  return { startsAt: studioMidnight(offer.startDate), endsAt: studioMidnight(offer.endDate, 1) };
}

export type OfferStatus = 'scheduled' | 'live' | 'ended';

export function offerStatus(offer: Pick<Offer, 'startDate' | 'endDate'>, now: number): OfferStatus {
  const { startsAt, endsAt } = offerWindow(offer);
  if (now < startsAt) return 'scheduled';
  return now < endsAt ? 'live' : 'ended';
}

export type LiveOffer = Offer & { endsAt: number };

/** Live offers, soonest end first; ties keep data order. The bar shows the first one. */
export function liveOffers(offers: readonly Offer[], now: number): LiveOffer[] {
  return offers
    .filter((offer) => offerStatus(offer, now) === 'live')
    .map((offer) => ({ ...offer, endsAt: offerWindow(offer).endsAt }))
    .sort((a, b) => a.endsAt - b.endsAt);
}

/** The next moment any offer starts or ends after `now`, or undefined when none will. */
export function nextBoundary(offers: readonly Offer[], now: number): number | undefined {
  let next: number | undefined;
  for (const offer of offers) {
    const { startsAt, endsAt } = offerWindow(offer);
    for (const moment of [startsAt, endsAt]) {
      if (moment > now && (next === undefined || moment < next)) next = moment;
    }
  }
  return next;
}

/** A plan's regular price (from the memberships record, 006) and what an offer does to it. */
export interface PricedPlan {
  regularPrice: number;
  discount: OfferDiscount;
}

/** What a member pays for a plan in an offer, in whole pounds. */
export function offerPrice(plan: PricedPlan): number {
  switch (plan.discount.type) {
    case 'price':
      return plan.discount.price;
    case 'percent':
      return Math.round((plan.regularPrice * (100 - plan.discount.percent)) / 100);
    case 'none':
      return plan.regularPrice;
  }
}

export function isDiscounted(plan: PricedPlan): boolean {
  return offerPrice(plan) < plan.regularPrice;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Time left until `endsAt`, never negative. Seconds round up, as countdowns do: 4.2 s left reads
 * "00:00:05" and 0:00:00 shows only at the end itself, when the offer goes (research §6).
 */
export function countdownParts(endsAt: number, now: number): CountdownParts {
  const total = Math.max(0, Math.ceil((endsAt - now) / 1000));
  return {
    days: Math.floor(total / 86_400),
    hours: Math.floor((total % 86_400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}
