import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { AppBadges } from '../../../components/AppBadges';
import { LeadForm } from '../../../components/lead-form/LeadForm';
import { useGymInfo } from '../../../hooks/useGymInfo';
import { isOnlineCoachingAbsent, useOnlineCoaching } from '../../../hooks/useOnlineCoaching';
import { localize } from '../../../lib/schemas/localized';
import { useOfferFormat } from '../offers/useOfferFormat';
import { SECTION_IDS } from '../sections';
import { Benefits } from './Benefits';
import { Steps } from './Steps';
import styles from './OnlineCoaching.module.css';

/**
 * Online coaching, right after Transformations (specs/012-online-coaching). What it is and what it
 * costs come from the content record (admin-editable later); the form is the shared lead form.
 * The source order is the phone's: intro and price, form, then benefits, steps and the app badges
 * (whose links come from the gym info). Loading holds the space; with no content the section isn't
 * rendered and useMenuSections hides its links.
 */
export function OnlineCoaching() {
  const { t } = useTranslation();
  const { amount, language } = useOfferFormat();
  const headingId = useId();
  const query = useOnlineCoaching();
  const { data } = query;
  const gym = useGymInfo();

  if (isOnlineCoachingAbsent(query)) return null;

  return (
    <section
      id={SECTION_IDS.onlineCoaching}
      aria-labelledby={data ? headingId : undefined}
      aria-label={data ? undefined : t('sections.onlineCoaching')}
      aria-busy={data ? undefined : true}
      className={styles.section}
    >
      <div className={styles.panel}>
        {data && (
          <>
            <div>
              <p className={styles.eyebrow}>{localize(data.eyebrow, language)}</p>
              <h2 id={headingId} className={styles.title}>
                {localize(data.headline, language)}
              </h2>
              <p className={styles.intro}>{localize(data.intro, language)}</p>
              <p className={styles.price}>
                <span className={styles.priceNote}>{t('onlineCoaching.startingFrom')}</span>{' '}
                <span className={styles.monthly}>
                  <span className={styles.amount}>
                    {amount(data.monthlyPrice)}{' '}
                    <span className={styles.currency}>{t('onlineCoaching.currency')}</span>
                  </span>{' '}
                  <span className={styles.priceNote}>{t('onlineCoaching.perMonth')}</span>
                </span>
              </p>
            </div>
            <div className={styles.form}>
              <LeadForm
                interest="online-coaching"
                whatsAppService="onlineCoaching"
                copy={{
                  title: t('onlineCoaching.form.title'),
                  intro: t('onlineCoaching.form.intro'),
                  submit: t('onlineCoaching.form.submit'),
                  privacy: t('onlineCoaching.form.privacy'),
                  sent: (number) => t('onlineCoaching.form.sent', { number }),
                }}
              />
            </div>
            <div>
              <Benefits benefits={data.benefits} language={language} />
              <Steps steps={data.steps} language={language} />
              {gym.isPending && <div className={styles.appsLoading} />}
              {gym.data && (
                <div className={styles.apps}>
                  <AppBadges apps={gym.data.apps} showTitle />
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
