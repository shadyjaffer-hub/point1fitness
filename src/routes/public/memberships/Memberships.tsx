import { useId, useMemo } from 'react';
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
 * Memberships & offers, right after Transformations (specs/006-memberships-offers). Plans and
 * perks come from the memberships record; while an offer is live the same section changes: the
 * peach strip replaces "Starting from", plans in the offer show their offer prices, and
 * the terms sit under the cards (FR-007–FR-013). States: contracts/memberships.md.
 */
export function Memberships() {
  const { t } = useTranslation();
  const format = useOfferFormat();
  const baseId = useId();
  const headingId = `${baseId}-heading`;
  const query = useMemberships();
  const { data } = query;
  // One offer at a time: the soonest-ending live one, the same as the offer bar (FR-013). When it
  // ends, the next live one (if any) takes over.
  const [offer] = useLiveOffers().offers;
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
              <OfferStrip offer={offer} />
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
            <ul className={styles.plans}>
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
