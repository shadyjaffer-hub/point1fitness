import { buildWhatsAppLink } from './whatsapp';

describe('buildWhatsAppLink', () => {
  it('builds a wa.me link with the encoded message', () => {
    expect(buildWhatsAppLink('201000000000', 'Hi there & welcome?')).toBe(
      'https://wa.me/201000000000?text=Hi%20there%20%26%20welcome%3F',
    );
  });

  it('keeps Arabic text intact through encoding', () => {
    const message = 'أهلاً Point 1! عندي اهتمام بـالكلاسات، ممكن تفاصيل أكتر؟';
    const url = new URL(buildWhatsAppLink('201000000000', message));
    expect(url.searchParams.get('text')).toBe(message);
  });

  it.each(['+201000000000', '20 100 000 0000', '12345', '', '0201029180407', '0102918040'])(
    'rejects %j',
    (number) => {
      expect(() => buildWhatsAppLink(number, 'Hi')).toThrow();
    },
  );

  it.each(['01029180407', '201029180407'])('links %j to the international number', (number) => {
    expect(buildWhatsAppLink(number, 'Hi')).toMatch(/^https:\/\/wa\.me\/201029180407\?/);
  });
});
