import { useTranslation } from 'react-i18next';
import { WhatsAppIcon } from '../../../components/icons';
import { useWhatsAppLink } from '../../../hooks/useWhatsAppLink';
import type { LiveOffer } from '../../../lib/offers';
import { localize } from '../../../lib/schemas/localized';
import { Countdown } from './Countdown';
import { PlanCard } from './PlanCard';
import { useOfferFormat } from './useOfferFormat';
import styles from './Offers.module.css';

interface OfferDetailsProps {
  offer: LiveOffer;
  headingId: string;
}

/**
 * One offer inside the dark panel (FR-008, FR-011, FR-012): eyebrow with the end date, the name
 * as the section's h2, the countdown when on, the WhatsApp button, a card per plan, the terms.
 */
export function OfferDetails({ offer, headingId }: OfferDetailsProps) {
  const { t } = useTranslation();
  const format = useOfferFormat();
  const name = localize(offer.name, format.language);
  const whatsAppHref = useWhatsAppLink(undefined, {
    messageKey: 'whatsapp.message.offer',
    values: { offer: name },
  });

  return (
    <>
      <div className={styles.head}>
        <div className={styles.titleBlock}>
          <p className={styles.eyebrow}>
            {t('offers.eyebrow', { date: format.date(offer.endDate) })}
          </p>
          <h2 id={headingId} className={styles.title}>
            {name}
          </h2>
        </div>
        {offer.showCountdown && <Countdown endsAt={offer.endsAt} variant="boxes" />}
        {whatsAppHref && (
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.claim}
            aria-label={`${t('offers.claim')} ${t('newTab')}`}
          >
            <WhatsAppIcon />
            <span>{t('offers.claim')}</span>
          </a>
        )}
      </div>
      <ul className={styles.plans}>
        {offer.plans.map((plan) => (
          <li key={plan.id}>
            <PlanCard plan={plan} />
          </li>
        ))}
      </ul>
      <p className={styles.terms}>{localize(offer.terms, format.language)}</p>
    </>
  );
}
