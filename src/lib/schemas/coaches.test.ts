import coaches from '../mock/coaches.json';
import { coachesSchema } from './coaches';

const [first] = coaches;
const photo = {
  sources: [{ url: '/images/coaches/youssef-400.webp', width: 400 }],
  width: 400,
  height: 500,
  alt: { en: 'Youssef Adel', ar: 'يوسف عادل' },
};
const withPhotoUrl = (url: string) => [
  { ...first, photo: { ...photo, sources: [{ url, width: 400 }] } },
];

describe('coachesSchema', () => {
  it('parses the mock data', () => {
    expect(coachesSchema.safeParse(coaches).success).toBe(true);
  });

  it('accepts a coach without a photo, with one, and an empty list', () => {
    expect(coachesSchema.safeParse([first]).success).toBe(true);
    expect(coachesSchema.safeParse([{ ...first, photo }]).success).toBe(true);
    expect(coachesSchema.safeParse([]).success).toBe(true);
  });

  it.each([
    ['an empty name', [{ ...first, name: { en: '', ar: 'x' } }]],
    ['an empty role', [{ ...first, role: { en: 'x', ar: '' } }]],
    ['a role with a line break', [{ ...first, role: { en: 'Head coach\nBoxing', ar: 'x' } }]],
    ['a missing language', [{ ...first, role: { en: 'Head coach' } }]],
    ['an empty id', [{ ...first, id: '' }]],
    ['an unknown key', [{ ...first, foto: photo }]],
    ['duplicate ids', [first, { ...first }]],
    ['a protocol-relative photo URL', withPhotoUrl('//example.com/a.webp')],
    ['a backslash photo URL', withPhotoUrl('/\\example.com/a.webp')],
  ])('rejects %s', (_label, value) => {
    expect(coachesSchema.safeParse(value).success).toBe(false);
  });
});
