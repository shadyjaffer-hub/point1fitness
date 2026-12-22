import { useTranslation } from 'react-i18next';
import { useLiveOffers } from '../../../hooks/useOffers';
import { localize } from '../../../lib/schemas/localized';
import { SECTION_IDS } from '../sections';
import { SHOW_SOONEST_OFFER_EVENT } from './Offers';
import { Countdown } from './Countdown';
import { useOfferFormat } from './useOfferFormat';
import styles from './OfferBar.module.css';

/**
 * The slim orange bar above the header while an offer is live (FR-005, FR-006): the soonest-ending
 * offer's name and bar line, its countdown (or its end date when the countdown is off), and a
 * link to the Offers section, which also selects this offer there if another tab was chosen
 * (FR-008a). Nothing while loading, on error or when no offer is live.
 */
export function OfferBar() {
  const { t } = useTranslation();
  const format = useOfferFormat();
  const [offer] = useLiveOffers().offers;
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
        <a
          className={styles.link}
          href={`#${SECTION_IDS.offers}`}
          onClick={() => window.dispatchEvent(new Event(SHOW_SOONEST_OFFER_EVENT))}
        >
          {t('offers.bar.see')}
        </a>
      </p>
    </div>
  );
}
