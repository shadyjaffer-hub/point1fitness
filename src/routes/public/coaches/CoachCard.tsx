import { useState } from 'react';
import type { Language } from '../../../i18n/languages';
import type { Coach } from '../../../lib/schemas/coaches';
import { localize } from '../../../lib/schemas/localized';
import styles from './Coaches.module.css';

/** Two per row below 900 px, then a quarter of the 75rem content width (research §3). */
const PHOTO_SIZES = '(min-width: 1264px) 18rem, (min-width: 900px) 23vw, 46vw';

/**
 * One coach (008): photo frame, name, role. The frame is the same size with or without a photo.
 * A photo that fails to load is dropped, so visitors see the plain frame and never a broken-image
 * icon; if the data later gives another address, that one is tried.
 */
export function CoachCard({ coach, language }: { coach: Coach; language: Language }) {
  const { photo } = coach;
  const src = photo?.sources[photo.sources.length - 1]?.url;
  const [failedSrc, setFailedSrc] = useState<string>();
  const shownPhoto = src === failedSrc ? undefined : photo;

  return (
    <>
      <div className={styles.frame} aria-hidden={shownPhoto ? undefined : true}>
        {shownPhoto && (
          <img
            // loading before src: Safari only defers the request when it reads "lazy" first.
            loading="lazy"
            decoding="async"
            src={src}
            srcSet={shownPhoto.sources.map((source) => `${source.url} ${source.width}w`).join(', ')}
            sizes={PHOTO_SIZES}
            width={shownPhoto.width}
            height={shownPhoto.height}
            alt={localize(shownPhoto.alt, language)}
            onError={() => setFailedSrc(src)}
          />
        )}
      </div>
      {/* dir="auto": text typed in the other script still lays out in its own direction. */}
      <strong className={styles.name} dir="auto">
        {localize(coach.name, language)}
      </strong>
      <p className={styles.role} dir="auto">
        {localize(coach.role, language)}
      </p>
    </>
  );
}
