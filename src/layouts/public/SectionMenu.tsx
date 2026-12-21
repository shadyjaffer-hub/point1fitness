import { useTranslation } from 'react-i18next';
import { PAGE_SECTIONS, type PageSection } from '../../routes/public/sections';
import styles from './SectionMenu.module.css';

interface SectionMenuProps {
  /** Defaults to the page's registry; tests pass test-only sections. */
  sections?: readonly PageSection[];
  label: string;
  id?: string;
  className?: string;
  onNavigate?: () => void;
  /** Phone menu state, read by the header's CSS. */
  'data-open'?: boolean;
}

/** Links to the page's sections, in page order. Renders nothing when there are none (FR-007). */
export function SectionMenu({
  sections = PAGE_SECTIONS,
  label,
  id,
  className,
  onNavigate,
  'data-open': dataOpen,
}: SectionMenuProps) {
  const { t } = useTranslation();
  if (sections.length === 0) return null;

  return (
    <nav id={id} aria-label={label} className={className} data-open={dataOpen}>
      <ul className={styles.list}>
        {sections.map((section) => (
          <li key={section.id}>
            <a className={styles.link} href={`#${section.id}`} onClick={onNavigate}>
              {t(section.labelKey)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
