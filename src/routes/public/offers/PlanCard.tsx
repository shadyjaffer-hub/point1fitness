import { useTranslation } from 'react-i18next';
import { isDiscounted, offerPrice } from '../../../lib/offers';
import { localize } from '../../../lib/schemas/localized';
import type { OfferPlan } from '../../../lib/schemas/offers';
import { useOfferFormat } from './useOfferFormat';
import styles from './Offers.module.css';

/**
 * One plan in an offer (FR-009, FR-010): name; "Was" + the regular price struck through when
 * discounted (the word "Was" is what screen readers hear, research §4); the offer price; the bonus.
 */
export function PlanCard({ plan }: { plan: OfferPlan }) {
  const { t } = useTranslation();
  const format = useOfferFormat();
  const price = (value: number) => t('offers.price', { amount: format.amount(value) });

  return (
    <article className={styles.plan}>
      <h3 className={styles.planName}>{localize(plan.name, format.language)}</h3>
      {isDiscounted(plan) && (
        <p className={styles.was}>
          {t('offers.was')} <s>{price(plan.regularPrice)}</s>
        </p>
      )}
      <p className={styles.price}>
        <span className={styles.amount}>{format.amount(offerPrice(plan))}</span>{' '}
        <span className={styles.currency}>{t('offers.currency')}</span>
      </p>
      {plan.bonusMonths > 0 && (
        <p className={styles.bonus}>
          {t('offers.bonus', { count: plan.bonusMonths })}
          {plan.bonusNeedsGroup && ` ${t('offers.bonusGroup')}`}
        </p>
      )}
    </article>
  );
}
