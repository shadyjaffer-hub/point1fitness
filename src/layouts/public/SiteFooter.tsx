import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { AppBadges } from '../../components/AppBadges';
import { Logo } from '../../components/Logo';
import { SocialLinks } from '../../components/SocialLinks';
import { useGymInfo } from '../../hooks/useGymInfo';
import type { PageSection } from '../../routes/public/sections';
import { useMenuSections } from '../../routes/public/useMenuSections';
import { SectionMenu } from './SectionMenu';
import styles from './SiteFooter.module.css';

/**
 * Public site footer: logo, section links, member log in, social links (FR-009), the coaching app's
 * store badges (012, FR-023), copyright.
 */
export function SiteFooter({ sections: sectionsProp }: { sections?: readonly PageSection[] }) {
  // The page's registry minus sections with nothing to show (004); tests pass their own.
  const menuSections = useMenuSections();
  const sections = sectionsProp ?? menuSections;
  const { t } = useTranslation();
  const { data } = useGymInfo();

  return (
    <footer className={styles.footer}>
      <Logo />
      <div className={styles.links}>
        <SectionMenu sections={sections} label={t('footer.nav')} />
        <Link to="/login" className={styles.link}>
          {t('footer.memberLogin')}
        </Link>
        {data && <SocialLinks socials={data.socials} />}
      </div>
      {data && (
        <div className={styles.apps}>
          <AppBadges apps={data.apps} />
        </div>
      )}
      <p className={styles.copyright}>
        {t('footer.copyright', { year: new Date().getFullYear() })}
      </p>
    </footer>
  );
}
