import { leadContactSchema, leadSchema } from './lead';

const contact = { name: 'Ahmed', phone: '01012345678' };

describe('leadContactSchema', () => {
  it('trims the name and normalises the phone', () => {
    expect(leadContactSchema.parse({ name: '  Ahmed Ali ', phone: '+20 10 1234 5678' })).toEqual({
      name: 'Ahmed Ali',
      phone: '01012345678',
    });
  });

  it.each(['', '   ', 'a'.repeat(81)])('rejects the name %j', (name) => {
    expect(leadContactSchema.safeParse({ ...contact, name }).success).toBe(false);
  });

  it('accepts an 80-character name', () => {
    expect(leadContactSchema.safeParse({ ...contact, name: 'a'.repeat(80) }).success).toBe(true);
  });

  it.each(['', '0101 234', '010123456789', '02 2345 6789', '+44 7911 123456', '1012345678'])(
    'rejects the phone %j',
    (phone) => {
      expect(leadContactSchema.safeParse({ ...contact, phone }).success).toBe(false);
    },
  );
});

describe('leadSchema', () => {
  const lead = { ...contact, interest: 'online-coaching', locale: 'ar' };

  it('accepts a full lead', () => {
    expect(leadSchema.parse(lead)).toEqual(lead);
  });

  it.each([{ interest: 'something-else' }, { interest: undefined }, { locale: 'fr' }])(
    'rejects %j',
    (change) => {
      expect(leadSchema.safeParse({ ...lead, ...change }).success).toBe(false);
    },
  );
});
