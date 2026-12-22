import { useId, useState } from 'react';
import { useLiveOffers } from '../../../hooks/useOffers';
import { SECTION_IDS } from '../sections';
import { OfferDetails } from './OfferDetails';
import { OfferTabs } from './OfferTabs';
import styles from './Offers.module.css';

/**
 * The Offers section, after Transformations and before Memberships (specs/005-offers). Renders
 * only while an offer is live (FR-002): nothing while loading, on error or when none is live
 * (contracts/offers.md). One dark panel; with two or more live offers, a tab per offer, soonest
 * end first and selected (FR-008a). If the selected offer ends, the first live one is shown.
 */
export function Offers() {
  const { offers } = useLiveOffers();
  const [selectedId, setSelectedId] = useState<string>();
  const baseId = useId();
  const headingId = `${baseId}-heading`;
  const panelId = `${baseId}-panel`;
  const tabId = (offerId: string) => `${baseId}-tab-${offerId}`;

  const selected = offers.find((offer) => offer.id === selectedId) ?? offers[0];
  if (!selected) return null;
  const hasTabs = offers.length > 1;

  return (
    <section id={SECTION_IDS.offers} aria-labelledby={headingId} className={styles.section}>
      <div className={styles.panel}>
        {hasTabs && (
          <OfferTabs
            offers={offers}
            selectedId={selected.id}
            onSelect={setSelectedId}
            tabId={tabId}
            panelId={panelId}
          />
        )}
        <div
          id={panelId}
          role={hasTabs ? 'tabpanel' : undefined}
          aria-labelledby={hasTabs ? tabId(selected.id) : undefined}
          className={styles.details}
        >
          <OfferDetails key={selected.id} offer={selected} headingId={headingId} />
        </div>
      </div>
    </section>
  );
}
