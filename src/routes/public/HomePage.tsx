import { Hero } from './hero/Hero';

/**
 * The landing page body. The hero comes first and is not in the section menu (002).
 * Every other section is its own feature (backlog 003–011): it adds itself to PAGE_SECTIONS
 * (src/routes/public/sections.ts) and renders here with id={section.id}
 * (specs/001-page-shell/contracts/page-sections.md).
 */
export default function HomePage() {
  return <Hero />;
}
