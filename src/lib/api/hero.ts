import heroMock from '../mock/hero.json';
import { heroContentSchema, type HeroContent } from '../schemas/hero';

/**
 * The hero's content. Reads mock data for now; becomes a Supabase query later
 * (specs/002-hero/contracts/hero-content.md). Parsed with the shared Zod schema either way.
 */
export async function fetchHeroContent(): Promise<HeroContent> {
  return heroContentSchema.parse(heroMock);
}
