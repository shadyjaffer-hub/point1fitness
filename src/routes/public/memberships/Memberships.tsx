import { useEffect, useId, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { isMembershipsAbsent, useMemberships } from '../../../hooks/useMemberships';
import { useLiveOffers } from '../../../hooks/useOffers';
import { resolveOfferPlans, startingFrom } from '../../../lib/memberships';
import { localize } from '../../../lib/schemas/localized';
import { useOfferFormat } from '../offers/useOfferFormat';
import { SECTION_IDS } from '../sections';
import { OfferStrip } from './OfferStrip';
import { Perks } from './Perks';
import { PlanCard } from './PlanCard';
import styles from './Memberships.module.css';

/**
 * Dispatched on `window` by the offer bar's "See the offer" link. The section then selects the
 * soonest-ending offer, the one the bar shows (FR-013; 005 research §12).
 */
export const SHOW_SOONEST_OFFER_EVENT = 'p1f:show-soonest-offer';

/**
 * Memberships & offers, right after Transformations (specs/006-memberships-offers). Plans and
 * perks come from the memberships record; while an offer is live the same section changes: the
 * peach strip replaces "Starting from", plans in the selected offer show their offer prices, and
 * the terms sit under the cards (FR-007–FR-013). States: contracts/memberships.md.
 */
export function Memberships() {
  const { t } = useTranslation();
  const format = useOfferFormat();
  const baseId = useId();
  const headingId = `${baseId}-heading`;
  const plansId = `${baseId}-plans`;
  const query = useMemberships();
  const { data } = query;
  const { offers } = useLiveOffers();
  const [selectedId, setSelectedId] = useState<string>();

  useEffect(() => {
    const showSoonest = () => setSelectedId(undefined);
    window.addEventListener(SHOW_SOONEST_OFFER_EVENT, showSoonest);
    return () => window.removeEventListener(SHOW_SOONEST_OFFER_EVENT, showSoonest);
  }, []);

  // If the selected offer ends, the soonest live one takes over (FR-013).
  const offer = offers.find((live) => live.id === selectedId) ?? offers[0];
  const offered = useMemo(
    () => (offer && data ? resolveOfferPlans(offer, data.plans) : undefined),
    [offer, data],
  );

  if (isMembershipsAbsent(query)) return null;
  const offerName = offer ? localize(offer.name, format.language) : undefined;

  return (
    <section
      id={SECTION_IDS.memberships}
      aria-labelledby={headingId}
      aria-busy={data ? undefined : true}
      className={styles.section}
    >
      <div className={styles.inner}>
        <div className={styles.head}>
          <div className={styles.headText}>
            <p className={styles.eyebrow}>{t('memberships.eyebrow')}</p>
            <h2 id={headingId} className={styles.title}>
              {t('memberships.headline')}
            </h2>
          </div>
          {data &&
            (offer ? (
              <OfferStrip
                offers={offers}
                selected={offer}
                onSelect={setSelectedId}
                baseId={baseId}
                plansId={plansId}
              />
            ) : (
              <p className={styles.from}>
                <span className={styles.fromLabel}>{t('memberships.startingFrom')}</span>{' '}
                <span className={styles.fromPrice}>
                  <span className={styles.fromAmount}>
                    {format.amount(startingFrom(data.plans))}
                  </span>{' '}
                  <span className={styles.currency}>{t('offers.currency')}</span>
                </span>
              </p>
            ))}
        </div>
        {data ? (
          <>
            <ul id={plansId} className={styles.plans}>
              {data.plans.map((plan) => (
                <li key={plan.id}>
                  <PlanCard plan={plan} offered={offered?.get(plan.id)} offerName={offerName} />
                </li>
              ))}
            </ul>
            {offer && <p className={styles.terms}>{localize(offer.terms, format.language)}</p>}
            <Perks perks={data.perks} language={format.language} />
          </>
        ) : (
          <div className={styles.placeholder} />
        )}
      </div>
    </section>
  );
}
