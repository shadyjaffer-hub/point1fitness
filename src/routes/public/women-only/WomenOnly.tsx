import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { WhatsAppIcon } from '../../../components/icons';
import { isWomenOnlyAbsent, useGymInfo } from '../../../hooks/useGymInfo';
import { useHoursText } from '../../../hooks/useHoursText';
import { useWhatsAppLink } from '../../../hooks/useWhatsAppLink';
import { SECTION_IDS } from '../sections';
import { useWomenOnlyIntro } from './useWomenOnlyIntro';
import styles from './WomenOnly.module.css';

/** Adds an invisible word joiner so a narrow phone can't split "women-only" at its hyphen. */
const keepHyphenated = (label: string) => label.replaceAll('-', '-\u2060');

/**
 * Women-only hours, right after Memberships (specs/007-women-only-hours). The sessions are gym
 * info, the same data the hero reads; the intro's count and times of day are worked out from them.
 * Women can come without booking or a membership, so nothing here may suggest otherwise (FR-007).
 * Loading keeps the heading and reserves space; with no sessions, or when gym info fails, the
 * section isn't rendered and useMenuSections hides its links to match.
 */
export function WomenOnly() {
  const { t } = useTranslation();
  const baseId = useId();
  const headingId = `${baseId}-heading`;
  const weeklyId = `${baseId}-weekly`;
  const hours = useHoursText();
  const intro = useWomenOnlyIntro();
  const whatsAppHref = useWhatsAppLink('womenOnlyHours');
  const query = useGymInfo();
  const sessions = query.data?.womenOnlyHours;

  if (isWomenOnlyAbsent(query)) return null;

  return (
    <section
      id={SECTION_IDS.womenOnly}
      aria-labelledby={headingId}
      aria-busy={sessions ? undefined : true}
      className={styles.section}
    >
      <div className={styles.block}>
        <div className={styles.text}>
          <p className={styles.eyebrow}>{t('womenOnly.eyebrow')}</p>
          <h2 id={headingId} className={styles.title}>
            {t('womenOnly.headline')}
          </h2>
          <p className={styles.intro}>{sessions && intro(sessions)}</p>
        </div>
        <div className={styles.card}>
          {sessions && (
            <>
              <p id={weeklyId} className={styles.weekly}>
                {t('womenOnly.everyWeek')}
              </p>
              <ul aria-labelledby={weeklyId} className={styles.sessions}>
                {sessions.map((session) => (
                  <li
                    key={`${session.weekdays.join('-')} ${session.starts}`}
                    className={styles.session}
                  >
                    <p className={styles.days}>{hours.dayList(session.weekdays)}</p>
                    <p className={styles.time}>{hours.range(session.starts, session.ends)}</p>
                  </li>
                ))}
              </ul>
              {whatsAppHref && (
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.ask}
                  aria-label={`${t('womenOnly.ask')} ${t('newTab')}`}
                >
                  <WhatsAppIcon className={styles.askIcon} />
                  <span className={styles.askLabel}>{keepHyphenated(t('womenOnly.ask'))}</span>
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
