import { useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useGymInfo } from '../../hooks/useGymInfo';
import { isLanguage } from '../../i18n/languages';
import { localize } from '../../lib/schemas/localized';
import { setupCheckFormSchema, type SetupCheckForm } from '../../lib/schemas/setupCheck';
import { colorTokens } from '../../theme/tokens';
import styles from './HomePage.module.css';

/**
 * TEMPORARY setup-check page (backlog item 000). Replaced by the landing page in feature 001.
 * Shows the tokens, both font pairs (via the language switch) and the mock data layer.
 */
export default function HomePage() {
  const { t, i18n } = useTranslation();
  const language = isLanguage(i18n.language) ? i18n.language : 'en';

  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1>{t('setupCheck.title')}</h1>
        <p>{t('setupCheck.intro')}</p>
        <p className={styles.muted}>
          {t('setupCheck.language', { language, dir: i18n.dir(language) })}
        </p>
      </header>

      <section className={styles.section} aria-labelledby="colors">
        <h2 id="colors">{t('setupCheck.colors.title')}</h2>
        <ul className={styles.swatches}>
          {colorTokens.map((token) => (
            <li key={token} className={styles.swatch}>
              <span className={styles.chip} style={{ background: `var(${token})` }} />
              <code dir="ltr">{token}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="type">
        <h2 id="type">{t('setupCheck.type.title')}</h2>
        <p className={styles.label}>{t('setupCheck.type.displayLabel')}</p>
        <p className={styles.display}>{t('setupCheck.type.displaySample')}</p>
        <p className={styles.label}>{t('setupCheck.type.bodyLabel')}</p>
        <p>{t('setupCheck.type.bodySample')}</p>
      </section>

      <section className={styles.section} aria-labelledby="components">
        <h2 id="components">{t('setupCheck.components.title')}</h2>
        <div className={styles.row}>
          <button type="button" className={styles.primary}>
            {t('setupCheck.components.primary')}
          </button>
          <button type="button" className={styles.secondary}>
            {t('setupCheck.components.secondary')}
          </button>
        </div>
        <div className={styles.row}>
          <span className={`${styles.pill} ${styles.pillNew}`}>
            {t('setupCheck.components.statusNew')}
          </span>
          <span className={`${styles.pill} ${styles.pillJoined}`}>
            {t('setupCheck.components.statusJoined')}
          </span>
          <span className={`${styles.pill} ${styles.pillNeutral}`}>
            {t('setupCheck.components.statusNeutral')}
          </span>
        </div>
        <div className={styles.card}>{t('setupCheck.components.card')}</div>
      </section>

      <SetupCheckFormSection />
      <MockDataSection language={language} />

      <section className={styles.section} aria-labelledby="routes">
        <h2 id="routes">{t('setupCheck.routes.title')}</h2>
        <div className={styles.row}>
          <Link className={styles.secondary} to="/login">
            {t('nav.login')}
          </Link>
          <Link className={styles.secondary} to="/app">
            {t('nav.memberArea')}
          </Link>
          <Link className={styles.secondary} to="/admin">
            {t('nav.adminPanel')}
          </Link>
        </div>
      </section>
    </div>
  );
}

function SetupCheckFormSection() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SetupCheckForm>({ resolver: zodResolver(setupCheckFormSchema) });

  return (
    <section className={styles.section} aria-labelledby="form">
      <h2 id="form">{t('setupCheck.form.title')}</h2>
      <form className={styles.form} noValidate onSubmit={handleSubmit(() => setSubmitted(true))}>
        <label htmlFor="setup-name">{t('setupCheck.form.nameLabel')}</label>
        <input
          id="setup-name"
          className={styles.input}
          autoComplete="name"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'setup-name-error' : undefined}
          {...register('name', { onChange: () => setSubmitted(false) })}
        />
        {errors.name && (
          <p id="setup-name-error" className={styles.error}>
            {t('setupCheck.form.nameTooShort')}
          </p>
        )}
        <button type="submit" className={styles.primary}>
          {t('setupCheck.form.submit')}
        </button>
        {submitted && <p role="status">{t('setupCheck.form.valid')}</p>}
      </form>
    </section>
  );
}

function MockDataSection({ language }: { language: 'ar' | 'en' }) {
  const { t } = useTranslation();
  const { data, isPending, isError } = useGymInfo();

  return (
    <section className={styles.section} aria-labelledby="data">
      <h2 id="data">{t('setupCheck.data.title')}</h2>
      {isPending && <p>{t('setupCheck.data.loading')}</p>}
      {isError && <p className={styles.error}>{t('setupCheck.data.error')}</p>}
      {data && (
        <dl className={styles.facts}>
          <dt>{t('setupCheck.data.phone')}</dt>
          <dd>
            <bdi dir="ltr">{data.phone}</bdi>
          </dd>
          <dt>{t('setupCheck.data.hours')}</dt>
          {data.openingHours.map((slot) => (
            <dd key={slot.days.en}>
              {localize(slot.days, language)}:{' '}
              <bdi dir="ltr">
                {slot.opens}–{slot.closes}
              </bdi>
            </dd>
          ))}
        </dl>
      )}
    </section>
  );
}
