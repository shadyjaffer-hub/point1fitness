import { Coaches } from './coaches/Coaches';
import { Hero } from './hero/Hero';
import { ServicesStrip } from './home/ServicesStrip';
import { Memberships } from './memberships/Memberships';
import { OnlineCoaching } from './online-coaching/OnlineCoaching';
import { Transformations } from './transformations/Transformations';
import { WomenOnly } from './women-only/WomenOnly';

/**
 * The landing page body, in page order (docs/scope.md). The hero comes first and is not in the
 * section menu (002); then the services strip (003), transformations (004), online coaching
 * (012), memberships & offers (006; 005's offer bar sits in PublicLayout and links to it),
 * women-only hours (007) and coaches (008). Every other section is its own feature (backlog
 * 003–012): it adds itself to PAGE_SECTIONS (src/routes/public/sections.ts) and renders here with
 * id={section.id} (specs/001-page-shell/contracts/page-sections.md).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesStrip />
      <Transformations />
      <OnlineCoaching />
      <Memberships />
      <WomenOnly />
      <Coaches />
    </>
  );
}
