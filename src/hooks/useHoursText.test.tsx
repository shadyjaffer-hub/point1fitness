import { act, renderHook } from '@testing-library/react';
import i18n from '../i18n';
import { useHoursText } from './useHoursText';

const satThu = {
  days: { en: 'Sat – Thu', ar: 'من السبت للخميس' },
  opens: '13:00',
  closes: '23:00',
};
const friday = { days: { en: 'Friday', ar: 'الجمعة' }, closed: true as const };
const session = {
  days: { en: 'Sat, Sun, Tue', ar: 'السبت والحد والتلات' },
  starts: '17:00',
  ends: '20:00',
};

// specs/002-hero/contracts/hours.md
const expected = {
  en: {
    time: '1 PM',
    range: '1 PM – 11 PM',
    open: 'Sat – Thu · 1 PM – 11 PM',
    closed: 'Friday closed',
    session: 'Sat, Sun, Tue · 5 PM – 8 PM',
  },
  ar: {
    time: '1 الضهر',
    range: 'من 1 الضهر لـ 11 بالليل',
    open: 'من السبت للخميس · من 1 الضهر لـ 11 بالليل',
    closed: 'الجمعة إجازة',
    session: 'السبت والحد والتلات · من 5 العصر لـ 8 بالليل',
  },
};

describe.each(['en', 'ar'] as const)('useHoursText (%s)', (language) => {
  beforeEach(async () => {
    await i18n.changeLanguage(language);
  });

  it('words times, ranges, entries and sessions as in the contract', () => {
    const { result } = renderHook(() => useHoursText());
    const text = expected[language];
    expect(result.current.time('13:00')).toBe(text.time);
    expect(result.current.range('13:00', '23:00')).toBe(text.range);
    expect(result.current.entry(satThu)).toBe(text.open);
    expect(result.current.entry(friday)).toBe(text.closed);
    expect(result.current.session(session)).toBe(text.session);
  });
});

describe('useHoursText', () => {
  it('shows minutes when the time is not on the hour', async () => {
    await i18n.changeLanguage('en');
    const { result } = renderHook(() => useHoursText());
    expect(result.current.time('09:30')).toBe('9:30 AM');
  });

  it('follows a language switch', async () => {
    await i18n.changeLanguage('en');
    const { result } = renderHook(() => useHoursText());
    expect(result.current.entry(friday)).toBe('Friday closed');
    await act(() => i18n.changeLanguage('ar'));
    expect(result.current.entry(friday)).toBe('الجمعة إجازة');
  });
});
