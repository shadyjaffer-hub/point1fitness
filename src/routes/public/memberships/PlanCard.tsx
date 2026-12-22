import { useTranslation } from 'react-i18next';
import { useWhatsAppLink } from '../../../hooks/useWhatsAppLink';
import { perMonth, type OfferedPlan } from '../../../lib/memberships';
import { localize } from '../../../lib/schemas/localized';
import type { MembershipPlan } from '../../../lib/schemas/memberships';
import { useOfferFormat } from '../offers/useOfferFormat';
import styles from './Memberships.module.css';

interface PlanCardProps {
  plan: MembershipPlan;
  /** The plan as the selected offer shows it; undefined when no offer covers it (FR-012). */
  offered?: OfferedPlan;
  /** The selected offer's name, for the WhatsApp message (FR-011). */
  offerName?: string;
}

/**
 * One plan (FR-003–FR-005, FR-008–FR-012). Regular: price and, past one month, the per-month line.
 * In an offer: "Was" + the regular price struck through and "Save N%" when discounted (the word
 * "Was" is what screen readers hear; 005 research §4), the offer price, the bonus chip.
 * The best-value plan is the dark card with a badge. The button opens WhatsApp naming the plan,
 * and the offer when the plan is in one.
 */
export function PlanCard({ plan, offered, offerName }: PlanCardProps) {
  const { t } = useTranslation();
  const format = useOfferFormat();
  const name = localize(plan.name, format.language);
  const inOffer = offered !== undefined && offerName !== undefined;
  const whatsAppHref = useWhatsAppLink(
    undefined,
    inOffer
      ? { messageKey: 'whatsapp.message.planOffer', values: { plan: name, offer: offerName } }
      : { messageKey: 'whatsapp.message.plan', values: { plan: name } },
  );
  const price = (value: number) => t('memberships.price', { amount: format.amount(value) });
  const shownPrice = inOffer ? offered.price : plan.regularPrice;

  return (
    <article className={plan.bestValue ? `${styles.card} ${styles.best}` : styles.card}>
      <div className={styles.cardTop}>
        <h3 className={styles.planName}>{name}</h3>
        {plan.bestValue && <span className={styles.badge}>{t('memberships.bestValue')}</span>}
      </div>
      {inOffer && offered.discounted && (
        <p className={styles.was}>
          {t('offers.was')} <s>{price(offered.regularPrice)}</s>
          <span aria-hidden="true"> · </span>
          <span className={styles.save}>
            {t('memberships.save', { percent: format.amount(offered.savePercent) })}
          </span>
        </p>
      )}
      <p className={styles.price}>
        <span className={styles.amount}>{format.amount(shownPrice)}</span>{' '}
        <span className={styles.currency}>{t('offers.currency')}</span>
      </p>
      {!inOffer && plan.months > 1 && (
        <p className={styles.perMonth}>
          {t('memberships.perMonth', { amount: format.amount(perMonth(plan)) })}
        </p>
      )}
      {inOffer && offered.bonusMonths > 0 && (
        <p className={styles.bonus}>
          {t('offers.bonus', { count: offered.bonusMonths })}
          {offered.bonusNeedsGroup && ` ${t('offers.bonusGroup')}`}
        </p>
      )}
      <div className={styles.cardAction}>
        {whatsAppHref && (
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ask}
            aria-label={`${t('memberships.askLabel', { plan: name })} ${t('newTab')}`}
          >
            {t('memberships.ask')}
          </a>
        )}
      </div>
    </article>
  );
}
