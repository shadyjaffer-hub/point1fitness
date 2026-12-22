import { formatEgyptianMobile, normalizeEgyptianMobile } from './phone';

describe('normalizeEgyptianMobile', () => {
  it.each([
    '01012345678',
    '010 1234 5678',
    ' 010-1234-5678 ',
    '010.1234.5678',
    '(010) 1234 5678',
    '010\u20111234\u20115678', // non-breaking hyphens
    '+20 10 1234 5678',
    '+20 010 1234 5678',
    '0020 10 1234 5678',
    '201012345678',
    '٠١٠١٢٣٤٥٦٧٨',
    '+٢٠ ١٠ ١٢٣٤ ٥٦٧٨',
    '۰۱۰۱۲۳۴۵۶۷۸',
    '\u202A+20 10 1234 5678\u202C', // as copied from a phone's contacts
    '\u200E010 1234 5678\u200F',
    '\u061C+20 10 1234 5678', // Arabic letter mark
    '010\u00AD1234\u00AD5678', // soft hyphens
  ])('reads %j as 01012345678', (text) => {
    expect(normalizeEgyptianMobile(text)).toBe('01012345678');
  });

  it.each([
    ['too short', '0101 234', '0101234'],
    ['12 digits', '010123456789', '010123456789'],
    ['a landline', '02 2345 6789', '0223456789'],
    ['a landline with the country code', '+20 2 2345 6789', '+20223456789'],
    ['a foreign number', '+44 7911 123456', '+447911123456'],
    ['no leading 0 and no country code', '1012345678', '1012345678'],
    ['letters', 'call me', 'callme'],
    ['nothing', '', ''],
  ])('does not turn %s into a mobile', (_label, text, expected) => {
    expect(normalizeEgyptianMobile(text)).toBe(expected);
    expect(normalizeEgyptianMobile(text)).not.toMatch(/^01\d{9}$/);
  });
});

it('formats a mobile in groups that stay on one line', () => {
  expect(formatEgyptianMobile('01012345678')).toBe('010\u00a01234\u00a05678');
});
