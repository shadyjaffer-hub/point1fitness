import { useRef, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import type { LiveOffer } from '../../../lib/offers';
import { localize } from '../../../lib/schemas/localized';
import { useOfferFormat } from '../offers/useOfferFormat';
import styles from './Memberships.module.css';

interface OfferTabsProps {
  offers: readonly LiveOffer[];
  selectedId: string;
  onSelect: (id: string) => void;
  /** Builds the ids that tie each tab to the panel. */
  tabId: (offerId: string) => string;
  /** Ids of what the selected tab changes: the strip body and the plans list (research §5). */
  controls: string;
}

/**
 * One tab per live offer, when two or more are live (006 FR-013; moved from 005's dark panel into
 * the peach strip). WAI-ARIA tabs with automatic activation: arrow keys move and select (mirrored
 * in Arabic), Home/End jump.
 */
export function OfferTabs({ offers, selectedId, onSelect, tabId, controls }: OfferTabsProps) {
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
            aria-controls={controls}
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
