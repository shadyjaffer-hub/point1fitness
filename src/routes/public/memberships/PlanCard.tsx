import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckIcon } from '../../../components/icons';
import { perMonth, type OfferedPlan } from '../../../lib/memberships';
import { localize } from '../../../lib/schemas/localized';
import type { MembershipPlan } from '../../../lib/schemas/memberships';
import { useOfferFormat } from '../offers/useOfferFormat';
import styles from './Memberships.module.css';

interface PlanCardProps {
  plan: MembershipPlan;
  /** The plan as the live offer shows it; undefined when no offer covers it (FR-012). */
  offered?: OfferedPlan;
  /** The radio group's name (one per section). */
  group: string;
  picked: boolean;
  onPick: (planId: string) => void;
}

/**
 * One plan, as a radio option (FR-003, FR-004, FR-005, FR-008–FR-012). Regular: price and, past
 * one month, the per-month line. In an offer: "Was" + the regular price struck through and
 * "Save N%" when discounted (the word "Was" is what screen readers hear; 005 research §4), the
 * offer price, the bonus chip. The best-value plan is the dark card with a badge.
 *
 * The whole card picks the plan: a native radio (visually hidden; arrow keys and RTL come from the
 * browser) with a label stretched over the card. The radio is named by the plan and described by
 * the best-value badge and the card's price lines. The picked card shows a check and an outline, so it isn't colour alone.
 * The section's one button asks about the picked plan (research §8).
 */
export function PlanCard({ plan, offered, group, picked, onPick }: PlanCardProps) {
  const { t } = useTranslation();
  const format = useOfferFormat();
  const ids = useId();
  const radioId = `${ids}-radio`;
  const detailsId = `${ids}-details`;
  const badgeId = `${ids}-badge`;
  const name = localize(plan.name, format.language);
  const inOffer = offered !== undefined;
  const price = (value: number) => t('memberships.price', { amount: format.amount(value) });
  const shownPrice = inOffer ? offered.price : plan.regularPrice;
  const classes = [styles.card, plan.bestValue && styles.best, picked && styles.picked];

  return (
    <div className={classes.filter(Boolean).join(' ')}>
      <input
        id={radioId}
        type="radio"
        name={group}
        value={plan.id}
        checked={picked}
        onChange={() => onPick(plan.id)}
        aria-describedby={plan.bestValue ? `${badgeId} ${detailsId}` : detailsId}
        className={`${styles.radio} visually-hidden`}
      />
      <label htmlFor={radioId} className={styles.cardLabel}>
        <span className="visually-hidden">{name}</span>
      </label>
      <div className={styles.cardTop}>
        <span className={styles.pick} aria-hidden="true">
          {picked && <CheckIcon />}
        </span>
        <h3 className={styles.planName}>{name}</h3>
        {plan.bestValue && (
          <span id={badgeId} className={styles.badge}>
            {t('memberships.bestValue')}
          </span>
        )}
      </div>
      <div id={detailsId}>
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
      </div>
    </div>
  );
}
