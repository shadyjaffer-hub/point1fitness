import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import i18n from '../i18n';
import { LanguageSwitch } from './LanguageSwitch';

const STORAGE_KEY = 'p1f.language';

/** Loads a fresh copy of the i18n module, as on a new visit. */
async function freshI18n() {
  vi.resetModules();
  return (await import('../i18n')).default;
}

describe('LanguageSwitch', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('switches to Arabic and sets <html lang="ar" dir="rtl">', async () => {
    render(<LanguageSwitch />);
    expect(document.documentElement).toHaveAttribute('dir', 'ltr');

    await userEvent.click(screen.getByRole('button', { name: 'العربية' }));

    expect(document.documentElement).toHaveAttribute('lang', 'ar');
    expect(document.documentElement).toHaveAttribute('dir', 'rtl');
    expect(screen.getByRole('button', { name: 'English' })).toBeInTheDocument();
  });

  it('remembers the choice for the next visit', async () => {
    await i18n.changeLanguage('en');
    expect(localStorage.getItem(STORAGE_KEY)).toBe('en');
    expect((await freshI18n()).language).toBe('en');
  });

  it('opens in Arabic on a first visit', async () => {
    localStorage.removeItem(STORAGE_KEY);
    const fresh = await freshI18n();
    expect(fresh.language).toBe('ar');
    expect(document.documentElement).toHaveAttribute('dir', 'rtl');
  });

  it('falls back to Arabic when the saved choice is not a supported language', async () => {
    localStorage.setItem(STORAGE_KEY, 'fr');
    expect((await freshI18n()).language).toBe('ar');
  });
});
