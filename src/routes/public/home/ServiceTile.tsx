import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronIcon } from '../../../components/icons';
import { useWhatsAppLink } from '../../../hooks/useWhatsAppLink';
import type { PageSection } from '../sections';
import { resolveTileTarget, type ServiceTile as Tile, type TileTarget } from './serviceTiles';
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

  const target = resolveTileTarget(tile, sections);
  if (target.kind === 'section') {
    return (
      <a className={styles.tile} href={target.href}>
        {body}
      </a>
    );
  }
  return <WhatsAppTile target={target} name={name} body={body} />;
}

function WhatsAppTile({
  target,
  name,
  body,
}: {
  target: Extract<TileTarget, { kind: 'whatsapp' }>;
  name: string;
  body: ReactNode;
}) {
  const { t } = useTranslation();
  const href = useWhatsAppLink(target.service, { messageKey: target.messageKey });

  // No number yet: same look, but not a link, so there is never a broken one (FR-012).
  if (!href) return <span className={styles.tile}>{body}</span>;

  return (
    <a
      className={styles.tile}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} ${t('servicesStrip.opensWhatsApp')}`}
    >
      {body}
    </a>
  );
}
