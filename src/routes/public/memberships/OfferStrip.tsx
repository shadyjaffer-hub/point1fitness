import { useTranslation } from 'react-i18next';
import type { LiveOffer } from '../../../lib/offers';
import { localize } from '../../../lib/schemas/localized';
import { Countdown } from '../offers/Countdown';
import { useOfferFormat } from '../offers/useOfferFormat';
import styles from './Memberships.module.css';

/**
 * The peach strip beside the headline while an offer is live (FR-007): the eyebrow with the end
 * date, the offer name (not a heading; research §7) and the countdown boxes when the offer has
 * them on. One offer at a time: the soonest-ending live one, as in the offer bar (FR-013).
 */
export function OfferStrip({ offer }: { offer: LiveOffer }) {
  const { t } = useTranslation();
  const format = useOfferFormat();

  return (
    <div className={styles.strip}>
      <div className={styles.stripBody}>
        <div>
          <p className={styles.stripEyebrow}>
            {t('memberships.offer.eyebrow', { date: format.date(offer.endDate) })}
          </p>
          <p className={styles.offerName}>{localize(offer.name, format.language)}</p>
        </div>
        {offer.showCountdown && <Countdown key={offer.id} endsAt={offer.endsAt} variant="boxes" />}
      </div>
    </div>
  );
}
