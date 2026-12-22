import { Hero } from './hero/Hero';
import { ServicesStrip } from './home/ServicesStrip';
import { Offers } from './offers/Offers';
import { Transformations } from './transformations/Transformations';

/**
 * The landing page body, in page order (docs/scope.md). The hero comes first and is not in the
 * section menu (002); then the services strip (003), transformations (004) and offers (005, only
 * while an offer is live; its bar sits in PublicLayout). Every other
 * section is its own feature (backlog 003–011): it adds itself to PAGE_SECTIONS
 * (src/routes/public/sections.ts) and renders here with id={section.id}
 * (specs/001-page-shell/contracts/page-sections.md).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesStrip />
      <Transformations />
      <Offers />
    </>
  );
}
