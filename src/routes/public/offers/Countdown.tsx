import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { countdownParts } from '../../../lib/offers';
import { twoDigits } from './useOfferFormat';
import styles from './Countdown.module.css';

/** Re-reads the clock once a second, aligned to the whole second, so the display never drifts. */
function useNowEverySecond(): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      setNow(Date.now());
      timer = setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    timer = setTimeout(tick, 1000 - (Date.now() % 1000));
    return () => clearTimeout(timer);
  }, []);
  return now;
}

interface CountdownProps {
  /** UTC ms; the offer's end (LiveOffer.endsAt). */
  endsAt: number;
  /** `bar`: "ends in 16d 01:45:04" in the offer bar. `boxes`: four boxes in the section. */
  variant: 'bar' | 'boxes';
}

/**
 * Live time left to an offer's end (FR-013–FR-015). Only this component re-renders each second.
 * Screen readers get the boxes as one sentence in a `role="timer"`, which is not announced on
 * each tick (research §6). When it reaches zero, useLiveOffers removes the offer.
 */
export function Countdown({ endsAt, variant }: CountdownProps) {
  const { t } = useTranslation();
  const { days, hours, minutes, seconds } = countdownParts(endsAt, useNowEverySecond());

  if (variant === 'bar') {
    const time = `${twoDigits(hours)}:${twoDigits(minutes)}:${twoDigits(seconds)}`;
    // "01:45:04" stays left-to-right inside Arabic text on its own (colons between digits
    // take the digits' direction), so no isolation marks are needed.
    return <span role="timer">{t('offers.bar.endsIn', { days, time })}</span>;
  }

  const boxes = [
    { key: 'days', value: days, label: t('offers.countdown.days') },
    { key: 'hours', value: hours, label: t('offers.countdown.hours') },
    { key: 'minutes', value: minutes, label: t('offers.countdown.minutes') },
    { key: 'seconds', value: seconds, label: t('offers.countdown.seconds') },
  ];

  return (
    <div className={styles.countdown}>
      <span role="timer" className="visually-hidden">
        {t('offers.countdown.label', { days, hours, minutes })}
      </span>
      <ol className={styles.boxes} aria-hidden="true">
        {boxes.map((box) => (
          <li key={box.key} className={styles.box}>
            <span className={styles.boxValue}>{twoDigits(box.value)}</span>
            <span className={styles.boxLabel}>{box.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
