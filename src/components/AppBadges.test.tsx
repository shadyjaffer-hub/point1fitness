import { act, render, screen } from '@testing-library/react';
import appStoreAr from '../assets/badges/app-store-ar.svg';
import appStoreEn from '../assets/badges/app-store-en.svg';
import googlePlayAr from '../assets/badges/google-play-ar.svg';
import googlePlayEn from '../assets/badges/google-play-en.svg';
import i18n from '../i18n';
import { AppBadges } from './AppBadges';

const appStoreUrl = 'https://apps.apple.com/app/id6846859378';
const googlePlayUrl = 'https://play.google.com/store/apps/details?id=com.um.point1coaching';

/** Per language: title, then [link name, image alt, artwork] for the App Store and Google Play. */
const EXPECTED = {
  en: {
    title: 'Get the Point 1 coaching app',
    badges: [
      [
        'Download on the App Store (opens the App Store in a new tab)',
        'Download on the App Store',
        appStoreEn,
      ],
      [
        'Get it on Google Play (opens Google Play in a new tab)',
        'Get it on Google Play',
        googlePlayEn,
      ],
    ],
  },
  ar: {
    title: 'نزّل أبلكيشن Point 1 للكوتشينج',
    badges: [
      ['حمّل من App Store (بيفتح App Store في تاب جديدة)', 'حمّل من App Store', appStoreAr],
      ['نزّله من Google Play (بيفتح Google Play في تاب جديدة)', 'نزّله من Google Play', googlePlayAr],
    ],
  },
} as const;

function expectBadges(language: keyof typeof EXPECTED) {
  const links = screen.getAllByRole('link');
  const images = screen.getAllByRole('img');
  EXPECTED[language].badges.forEach(([name, alt, src], index) => {
    expect(links[index]).toHaveAccessibleName(name);
    expect(images[index]).toHaveAttribute('alt', alt);
    expect(images[index]).toHaveAttribute('src', src);
  });
}

describe('AppBadges', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('uses four different files', () => {
    expect(new Set([appStoreAr, appStoreEn, googlePlayAr, googlePlayEn]).size).toBe(4);
  });

  it.each(['en', 'ar'] as const)(
    'shows both stores in the page language (%s)',
    async (language) => {
      await i18n.changeLanguage(language);
      render(<AppBadges apps={{ appStoreUrl, googlePlayUrl }} showTitle />);
      expect(screen.getByText(EXPECTED[language].title)).toBeInTheDocument();
      expect(screen.getByRole('list')).toHaveAccessibleName(EXPECTED[language].title);
      expect(screen.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
        appStoreUrl,
        googlePlayUrl,
      ]);
      expectBadges(language);
    },
  );

  it('follows a language switch', async () => {
    render(<AppBadges apps={{ appStoreUrl, googlePlayUrl }} />);
    expectBadges('en');
    await act(() => i18n.changeLanguage('ar'));
    expectBadges('ar');
  });

  it('opens in a new tab, without access to this page', () => {
    render(<AppBadges apps={{ appStoreUrl, googlePlayUrl }} />);
    for (const link of screen.getAllByRole('link')) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it.each([
    ['App Store', { appStoreUrl }, 'Download on the App Store'],
    ['Google Play', { googlePlayUrl }, 'Get it on Google Play'],
  ])('shows only %s when only its link is set', (_, apps, alt) => {
    render(<AppBadges apps={apps} />);
    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.getByRole('img')).toHaveAttribute('alt', alt);
  });

  it('names the list for screen readers without a visible title', () => {
    render(<AppBadges apps={{ appStoreUrl }} />);
    expect(screen.getByRole('list')).toHaveAccessibleName(EXPECTED.en.title);
    expect(screen.queryByText(EXPECTED.en.title)).not.toBeInTheDocument();
  });

  it('renders nothing when neither link is set', () => {
    const { container } = render(<AppBadges apps={{}} showTitle />);
    expect(container).toBeEmptyDOMElement();
  });
});
