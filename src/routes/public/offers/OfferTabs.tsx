import { useRef, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import type { LiveOffer } from '../../../lib/offers';
import { localize } from '../../../lib/schemas/localized';
import { useOfferFormat } from './useOfferFormat';
import styles from './Offers.module.css';

interface OfferTabsProps {
  offers: readonly LiveOffer[];
  selectedId: string;
  onSelect: (id: string) => void;
  /** Builds the ids that tie each tab to the panel. */
  tabId: (offerId: string) => string;
  panelId: string;
}

/**
 * One tab per live offer, when two or more are live (FR-008a, research §7). WAI-ARIA tabs with
 * automatic activation: arrow keys move and select (mirrored in Arabic), Home/End jump.
 */
export function OfferTabs({ offers, selectedId, onSelect, tabId, panelId }: OfferTabsProps) {
  const { t, i18n } = useTranslation();
  const format = useOfferFormat();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const forward = i18n.dir() === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const backward = forward === 'ArrowLeft' ? 'ArrowRight' : 'ArrowLeft';
    const last = offers.length - 1;
    const target =
      event.key === forward
        ? (index + 1) % offers.length
        : event.key === backward
          ? (index - 1 + offers.length) % offers.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : undefined;
    if (target === undefined) return;
    event.preventDefault();
    const offer = offers[target];
    if (!offer) return;
    onSelect(offer.id);
    tabs.current[target]?.focus();
  }

  return (
    <div role="tablist" aria-label={t('offers.tabs')} className={styles.tabs}>
      {offers.map((offer, index) => {
        const selected = offer.id === selectedId;
        return (
          <button
            key={offer.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={tabId(offer.id)}
            aria-selected={selected}
            aria-controls={panelId}
            tabIndex={selected ? 0 : -1}
            className={styles.tab}
            onClick={() => onSelect(offer.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {localize(offer.name, format.language)}
          </button>
        );
      })}
    </div>
  );
}
