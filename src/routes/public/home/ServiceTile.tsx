import { useTranslation } from 'react-i18next';
import { ChevronIcon } from '../../../components/icons';
import { useWhatsAppLink } from '../../../hooks/useWhatsAppLink';
import type { PageSection } from '../sections';
import { resolveTileTarget, type ServiceTile as Tile } from './serviceTiles';
import styles from './ServicesStrip.module.css';

interface ServiceTileProps {
  tile: Tile;
  sections: readonly PageSection[];
}

/**
 * One tile: a single link to a WhatsApp chat or a page section. Every tile looks the same
 * whatever it leads to (FR-011a); only the accessible name says it opens WhatsApp.
 */
export function ServiceTile({ tile, sections }: ServiceTileProps) {
  const { t } = useTranslation();
  const name = t(`servicesStrip.tiles.${tile.service}`);
  const Icon = tile.icon;
  const body = (
    <>
      <span className={styles.icon}>
        <Icon />
      </span>
      <span className={styles.name}>{name}</span>
      <ChevronIcon className={styles.chevron} />
    </>
  );

  // Read for every tile, even one that jumps to a section: if the hook only ran once a tile fell
  // back to WhatsApp, it would refetch gym info that had failed, put the section back to loading,
  // and switch the tile back and forth without end (007).
  const whatsAppHref = useWhatsAppLink(tile.service, { messageKey: tile.messageKey });
  const target = resolveTileTarget(tile, sections);
  if (target.kind === 'section') {
    return (
      <a className={styles.tile} href={target.href}>
        {body}
      </a>
    );
  }

  // No number yet: same look, but not a link, so there is never a broken one (FR-012).
  if (!whatsAppHref) return <span className={styles.tile}>{body}</span>;

  return (
    <a
      className={styles.tile}
      href={whatsAppHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} ${t('servicesStrip.opensWhatsApp')}`}
    >
      {body}
    </a>
  );
}
