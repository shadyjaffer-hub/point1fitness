import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitch } from '../../components/LanguageSwitch';
import { Logo } from '../../components/Logo';
import { WhatsAppButton } from '../../components/WhatsAppButton';
import { CloseIcon, MenuIcon } from '../../components/icons';
import type { PageSection } from '../../routes/public/sections';
import { useMenuSections } from '../../routes/public/useMenuSections';
import { SectionMenu } from './SectionMenu';
import styles from './SiteHeader.module.css';

/**
 * Public site header: logo, section menu, language switch, WhatsApp button.
 * Below 1024 px the menu folds behind a button (FR-007a; 008 moved it from 960 px); with no
 * sections there's no button.
 */
export function SiteHeader({ sections: sectionsProp }: { sections?: readonly PageSection[] }) {
  // The page's registry minus sections with nothing to show (004); tests pass their own.
  const menuSections = useMenuSections();
  const sections = sectionsProp ?? menuSections;
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const hasMenu = sections.length > 0;

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <header ref={headerRef} className={styles.header}>
      <Logo />
      {hasMenu && (
        <SectionMenu
          sections={sections}
          id={menuId}
          label={t('header.sections')}
          className={styles.menu}
          data-open={open}
          onNavigate={() => setOpen(false)}
        />
      )}
      <div className={styles.actions}>
        <LanguageSwitch />
        <WhatsAppButton variant="header" />
        {hasMenu && (
          <button
            ref={buttonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? t('header.closeMenu') : t('header.openMenu')}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        )}
      </div>
    </header>
  );
}
