import { useTranslation } from 'react-i18next';
import type { Language } from '../../../i18n/languages';
import { localize } from '../../../lib/schemas/localized';
import type { Photo } from '../../../lib/schemas/photo';
import type { Transformation } from '../../../lib/schemas/transformations';
import styles from './Transformations.module.css';

/** Below 640 px a card is the full width; from 640 px half; from 1024 px a third (research §5). */
const PHOTO_SIZES = '(min-width: 1024px) 12rem, (min-width: 640px) 25vw, 50vw';

function Frame({ label, photo, language }: { label: string; photo?: Photo; language: Language }) {
  return (
    <div className={styles.frame} data-has-photo={photo ? true : undefined}>
      {photo && (
        <img
          src={photo.sources[photo.sources.length - 1]?.url}
          srcSet={photo.sources.map((source) => `${source.url} ${source.width}w`).join(', ')}
          sizes={PHOTO_SIZES}
          width={photo.width}
          height={photo.height}
          alt={localize(photo.alt, language)}
          loading="lazy"
          decoding="async"
        />
      )}
      <span className={styles.label}>{label}</span>
    </div>
  );
}

/** One before/after card: two frames in reading order, then name and result (004). */
export function TransformationCard({
  entry,
  language,
}: {
  entry: Transformation;
  language: Language;
}) {
  const { t } = useTranslation();
  return (
    <article className={styles.card}>
      <div className={styles.frames}>
        <Frame label={t('transformations.before')} photo={entry.before} language={language} />
        <Frame label={t('transformations.after')} photo={entry.after} language={language} />
      </div>
      <div className={styles.caption}>
        <strong className={styles.name}>{localize(entry.name, language)}</strong>
        {/* dir="auto": a result typed in the other script lays out in its own direction. It does
            not fix a leading "−"/"+" in Arabic, so Arabic results start with the number
            (data-model.md, research §9). */}
        <p className={styles.result} dir="auto">
          {localize(entry.result, language)}
        </p>
      </div>
    </article>
  );
}
