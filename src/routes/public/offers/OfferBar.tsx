import { useTranslation } from 'react-i18next';
import { useShownOffer } from '../../../hooks/useShownOffer';
import { localize } from '../../../lib/schemas/localized';
import { SECTION_IDS } from '../sections';
import { Countdown } from './Countdown';
import { useOfferFormat } from './useOfferFormat';
import styles from './OfferBar.module.css';

/**
 * The slim orange bar above the header while an offer is shown (FR-005, FR-006): the offer's name
 * and bar line, its countdown (or its end date when the countdown is off), and a link to the
 * Memberships section (006 FR-014), which shows the same offer (useShownOffer). Nothing while
 * loading, on error (offers or plans) or when no offer is shown.
 */
export function OfferBar() {
  const { t } = useTranslation();
  const format = useOfferFormat();
  const offer = useShownOffer()?.offer;
  if (!offer) return null;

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
