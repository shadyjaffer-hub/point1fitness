import { useTranslation } from 'react-i18next';
import type { LiveOffer } from '../../../lib/offers';
import { localize } from '../../../lib/schemas/localized';
import { Countdown } from '../offers/Countdown';
import { useOfferFormat } from '../offers/useOfferFormat';
import { OfferTabs } from './OfferTabs';
import styles from './Memberships.module.css';

interface OfferStripProps {
  /** Live offers, soonest end first. */
  offers: readonly LiveOffer[];
  selected: LiveOffer;
  onSelect: (id: string) => void;
  baseId: string;
  /** The plans list's id: the tabs also change the cards (research §5). */
  plansId: string;
}

/**
 * The peach strip beside the headline while an offer is live (FR-007, FR-013): tabs when two or
 * more offers are live, then the eyebrow with the end date, the offer name (not a heading;
 * research §7) and the countdown boxes when that offer has them on.
 */
export function OfferStrip({ offers, selected, onSelect, baseId, plansId }: OfferStripProps) {
  const { t } = useTranslation();
  const format = useOfferFormat();
  const hasTabs = offers.length > 1;
  const bodyId = `${baseId}-offer`;
  const tabId = (offerId: string) => `${baseId}-tab-${offerId}`;

  return (
    <div className={styles.strip}>
      {hasTabs && (
        <OfferTabs
          offers={offers}
          selectedId={selected.id}
          onSelect={onSelect}
          tabId={tabId}
          controls={`${bodyId} ${plansId}`}
        />
      )}
      <div
        id={bodyId}
        role={hasTabs ? 'tabpanel' : undefined}
        aria-labelledby={hasTabs ? tabId(selected.id) : undefined}
        // The panel holds nothing focusable, so it takes focus itself (WAI-ARIA tabs pattern).
        tabIndex={hasTabs ? 0 : undefined}
        className={styles.stripBody}
      >
        <div className={styles.stripText}>
          <p className={styles.stripEyebrow}>
            {t('memberships.offer.eyebrow', { date: format.date(selected.endDate) })}
          </p>
          <p className={styles.offerName}>{localize(selected.name, format.language)}</p>
        </div>
        {selected.showCountdown && (
          <Countdown key={selected.id} endsAt={selected.endsAt} variant="boxes" />
        )}
      </div>
    </div>
  );
}
