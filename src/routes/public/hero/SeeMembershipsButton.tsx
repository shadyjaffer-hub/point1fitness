import { useTranslation } from 'react-i18next';
import { useWhatsAppLink } from '../../../hooks/useWhatsAppLink';
import { MEMBERSHIPS_SECTION_ID, PAGE_SECTIONS, type PageSection } from '../sections';

interface SeeMembershipsButtonProps {
  /** Defaults to the page's registry; tests pass test-only sections. */
  sections?: readonly PageSection[];
  className?: string;
}

/**
 * Links to the Memberships section once 006 registers it; until then opens WhatsApp about
 * memberships (specs/002-hero/contracts/see-memberships.md).
 */
export function SeeMembershipsButton({
  sections = PAGE_SECTIONS,
  className,
}: SeeMembershipsButtonProps) {
  const { t } = useTranslation();
  const whatsAppHref = useWhatsAppLink('gymMembership');
  const label = t('hero.seeMemberships');

  if (sections.some((section) => section.id === MEMBERSHIPS_SECTION_ID)) {
    return (
      <a href={`#${MEMBERSHIPS_SECTION_ID}`} className={className}>
        {label}
      </a>
    );
  }

  if (!whatsAppHref) return null;
  return (
    <a
      href={whatsAppHref}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={`${label} ${t('newTab')}`}
    >
      {label}
    </a>
  );
}
