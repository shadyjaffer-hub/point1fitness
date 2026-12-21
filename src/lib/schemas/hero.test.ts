import hero from '../mock/hero.json';
import { heroContentSchema } from './hero';

const withPhoto = (photo: object) => ({ ...hero, photo: { ...hero.photo, ...photo } });

describe('heroContentSchema', () => {
  it('parses the mock data', () => {
    expect(heroContentSchema.safeParse(hero).success).toBe(true);
  });

  it('accepts an https photo address', () => {
    const photo = { sources: [{ url: 'https://cdn.example.com/hero.jpg', width: 800 }] };
    expect(heroContentSchema.safeParse(withPhoto(photo)).success).toBe(true);
  });

  it.each([
    ['a missing language', { ...hero, headline: { en: 'Train with a point.' } }],
    ['an empty headline', { ...hero, headline: { en: '', ar: 'x' } }],
    ['no photo sources', withPhoto({ sources: [] })],
    [
      'a non-https absolute URL',
      withPhoto({ sources: [{ url: 'http://example.com/a.jpg', width: 800 }] }),
    ],
    [
      'a protocol-relative URL',
      withPhoto({ sources: [{ url: '//example.com/a.jpg', width: 800 }] }),
    ],
    [
      'a backslash path that browsers read as another site',
      withPhoto({ sources: [{ url: '/\\example.com/a.jpg', width: 800 }] }),
    ],
    ['a non-integer width', withPhoto({ width: 10.5 })],
  ])('rejects %s', (_, content) => {
    expect(heroContentSchema.safeParse(content).success).toBe(false);
  });
});
