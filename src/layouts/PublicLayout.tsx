import { Outlet, useLocation } from 'react-router';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { OfferBar } from '../routes/public/offers/OfferBar';
import { SiteFooter } from './public/SiteFooter';
import { SiteHeader } from './public/SiteHeader';
import styles from './Layout.module.css';

/**
 * Frame for every public page: header, page body, footer, floating WhatsApp button. On the home
 * page the offer bar (005) sits above the header while an offer is live; it links to the home
 * page's Memberships section (006), so other pages don't show it (specs/005-offers/research.md §8).
 */
export default function PublicLayout() {
  const { pathname } = useLocation();
  return (
    <div className={styles.shell}>
      {pathname === '/' && <OfferBar />}
      <SiteHeader />
      <main className={styles.main}>
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppButton variant="floating" />
    </div>
  );
}
