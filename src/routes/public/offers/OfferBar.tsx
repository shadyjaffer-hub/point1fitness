import { useTranslation } from 'react-i18next';
import { isMembershipsAbsent, useMemberships } from '../../../hooks/useMemberships';
import { useLiveOffers } from '../../../hooks/useOffers';
import { localize } from '../../../lib/schemas/localized';
import { SECTION_IDS } from '../sections';
import { Countdown } from './Countdown';
import { useOfferFormat } from './useOfferFormat';
import styles from './OfferBar.module.css';

/**
 * The slim orange bar above the header while an offer is live (FR-005, FR-006): the soonest-ending
 * offer's name and bar line, its countdown (or its end date when the countdown is off), and a
 * link to the Memberships section (006 FR-014), which shows the same offer. Nothing while loading,
 * on error or when no offer is live. Also nothing once the plans data has failed: the section
 * isn't on the page then, so the link would lead nowhere (while plans load, the bar still shows).
 */
export function OfferBar() {
  const { t } = useTranslation();
  const format = useOfferFormat();
  const [offer] = useLiveOffers().offers;
  const membershipsAbsent = isMembershipsAbsent(useMemberships());
  if (!offer || membershipsAbsent) return null;

  return (
    <div className={styles.bar}>
      <p className={styles.text}>
        <strong className={styles.name}>{localize(offer.name, format.language)}</strong>{' '}
        <span>{localize(offer.barText, format.language)}</span>
        <span aria-hidden="true"> · </span>
        {offer.showCountdown ? (
          <Countdown endsAt={offer.endsAt} variant="bar" />
        ) : (
          <span>{t('offers.bar.endsOn', { date: format.date(offer.endDate) })}</span>
        )}{' '}
        <a className={styles.link} href={`#${SECTION_IDS.memberships}`}>
          {t('offers.bar.see')}
        </a>
      </p>
    </div>
  );
}
