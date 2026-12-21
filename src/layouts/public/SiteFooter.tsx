import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Logo } from '../../components/Logo';
import { SocialLinks } from '../../components/SocialLinks';
import { useGymInfo } from '../../hooks/useGymInfo';
import { PAGE_SECTIONS, type PageSection } from '../../routes/public/sections';
import { SectionMenu } from './SectionMenu';
import styles from './SiteFooter.module.css';

/** Public site footer: logo, section links, member log in, social links, copyright (FR-009). */
export function SiteFooter({ sections = PAGE_SECTIONS }: { sections?: readonly PageSection[] }) {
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
      <p className={styles.copyright}>
        {t('footer.copyright', { year: new Date().getFullYear() })}
      </p>
    </footer>
  );
}
