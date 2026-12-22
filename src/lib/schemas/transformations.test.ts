import transformations from '../mock/transformations.json';
import { transformationsSchema } from './transformations';

const [first] = transformations;
const photo = {
  sources: [{ url: '/images/transformations/sara-before-600.webp', width: 600 }],
  width: 600,
  height: 800,
  alt: { en: 'Sara M. before', ar: 'سارة م. قبل' },
};
const withPhotoUrl = (url: string) => [
  { ...first, before: { ...photo, sources: [{ url, width: 600 }] } },
];

describe('transformationsSchema', () => {
  it('parses the mock data', () => {
    expect(transformationsSchema.safeParse(transformations).success).toBe(true);
  });

  it('accepts entries without photos, with a photo, and an empty list', () => {
    expect(transformationsSchema.safeParse([first]).success).toBe(true);
    expect(transformationsSchema.safeParse([{ ...first, before: photo }]).success).toBe(true);
    expect(transformationsSchema.safeParse([{ ...first, after: photo }]).success).toBe(true);
    expect(transformationsSchema.safeParse([]).success).toBe(true);
  });

  it.each([
    ['an empty name', [{ ...first, name: { en: '', ar: 'x' } }]],
    ['an empty result', [{ ...first, result: { en: 'x', ar: '' } }]],
    ['a missing language', [{ ...first, result: { en: '−8 kg' } }]],
    ['an empty id', [{ ...first, id: '' }]],
    ['an unknown key', [{ ...first, befor: photo }]],
    ['duplicate ids', [first, { ...first }]],
    ['a protocol-relative photo URL', withPhotoUrl('//example.com/a.webp')],
    ['a backslash photo URL', withPhotoUrl('/\\example.com/a.webp')],
    ['a photo with no sources', [{ ...first, before: { ...photo, sources: [] } }]],
  ])('rejects %s', (_label, value) => {
    expect(transformationsSchema.safeParse(value).success).toBe(false);
  });
});
