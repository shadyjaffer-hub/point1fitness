import { useId, useState } from 'react';
import { WhatsAppIcon } from '../../../components/icons';
import { useTranslation } from 'react-i18next';
import { isMembershipsAbsent, useMemberships } from '../../../hooks/useMemberships';
import { useShownOffer } from '../../../hooks/useShownOffer';
import { useWhatsAppLink } from '../../../hooks/useWhatsAppLink';
import { startingFrom } from '../../../lib/memberships';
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
 * the terms sit under the cards (FR-007–FR-013). The cards are one choice with one WhatsApp
 * button under them (FR-005). States: contracts/memberships.md.
 */
export function Memberships() {
  const { t } = useTranslation();
  const format = useOfferFormat();
  const baseId = useId();
  const headingId = `${baseId}-heading`;
  const query = useMemberships();
  const { data } = query;
  // One offer at a time, the same as the offer bar (FR-013): the soonest-ending live offer that
  // changes a plan. When it ends, the next one (if any) takes over.
  const shown = useShownOffer();
  const offer = shown?.offer;
  const offered = shown?.plans;
  // One plan is picked at a time (FR-005): the visitor's choice, else the best-value plan, else the
  // first. The one button under the cards asks about it.
  const [pickedId, setPickedId] = useState<string>();
  const plans = data?.plans ?? [];
  const picked =
    plans.find((plan) => plan.id === pickedId) ?? plans.find((plan) => plan.bestValue) ?? plans[0];
  const pickedName = picked ? localize(picked.name, format.language) : '';
  const offerName = offer ? localize(offer.name, format.language) : undefined;
  const pickedInOffer = picked !== undefined && offerName !== undefined && offered?.has(picked.id);
  const whatsAppHref = useWhatsAppLink(
    undefined,
    pickedInOffer
      ? { messageKey: 'whatsapp.message.planOffer', values: { plan: pickedName, offer: offerName } }
      : { messageKey: 'whatsapp.message.plan', values: { plan: pickedName } },
  );

  if (isMembershipsAbsent(query)) return null;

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
                <span>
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
            <fieldset className={styles.choice}>
              <legend className="visually-hidden">{t('memberships.choose')}</legend>
              <ul className={styles.plans}>
                {data.plans.map((plan) => (
                  <li key={plan.id}>
                    <PlanCard
                      plan={plan}
                      offered={offered?.get(plan.id)}
                      group={`${baseId}-plan`}
                      picked={plan.id === picked?.id}
                      onPick={setPickedId}
                    />
                  </li>
                ))}
              </ul>
            </fieldset>
            {whatsAppHref && (
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ask}
                aria-label={`${t('memberships.askPlan', { plan: pickedName })} ${t('newTab')}`}
              >
                <WhatsAppIcon className={styles.askIcon} />
                {t('memberships.askPlan', { plan: pickedName })}
              </a>
            )}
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
