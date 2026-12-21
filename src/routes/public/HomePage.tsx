import { ServicesStrip } from './home/ServicesStrip';

/**
 * The landing page body. Each section is its own feature (backlog 002–011): it adds itself to
 * PAGE_SECTIONS (src/routes/public/sections.ts) and renders here with id={section.id}
 * (specs/001-page-shell/contracts/page-sections.md), in page order (docs/scope.md).
 */
export default function HomePage() {
  return (
    <>
      <ServicesStrip />
    </>
  );
}
