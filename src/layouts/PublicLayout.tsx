import { Outlet } from 'react-router';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { SiteFooter } from './public/SiteFooter';
import { SiteHeader } from './public/SiteHeader';
import styles from './Layout.module.css';

/** Frame for every public page: header, page body, footer, floating WhatsApp button. */
export default function PublicLayout() {
  return (
    <div className={styles.shell}>
      <SiteHeader />
      <main className={styles.main}>
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppButton variant="floating" />
    </div>
  );
}
