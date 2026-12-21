import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { useGymInfo } from '../../../hooks/useGymInfo';
import { useHoursText } from '../../../hooks/useHoursText';
import styles from './Hero.module.css';

function Entries({ items }: { items: string[] }) {
  const { t } = useTranslation();
  return items.map((item, index) => (
    <Fragment key={index}>
      {index > 0 && t('hours.separator')}
      <span className={styles.entry}>{item}</span>
    </Fragment>
  ));
}

/** The hero's opening-hours and women-only lines, from the gym-info data (FR-011–FR-015). */
export function HeroHours() {
  const { t } = useTranslation();
  const { data } = useGymInfo();
  const hours = useHoursText();
  if (!data) return null;

  return (
    <>
      {data.openingHours.length > 0 && (
        <p>
          {t('hero.openLabel')} <Entries items={data.openingHours.map(hours.entry)} />
        </p>
      )}
      {data.womenOnlyHours.length > 0 && (
        <p>
          {t('hero.womenOnlyLabel')} <Entries items={data.womenOnlyHours.map(hours.session)} />
        </p>
      )}
    </>
  );
}
