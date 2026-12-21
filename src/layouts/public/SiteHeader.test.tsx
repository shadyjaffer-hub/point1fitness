import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import i18n from '../../i18n';
import type { PageSection } from '../../routes/public/sections';
import { renderWithProviders } from '../../test/render';
import { SiteHeader } from './SiteHeader';

const sections: PageSection[] = [
  { id: 'first', labelKey: 'footer.memberLogin' },
  { id: 'second', labelKey: 'header.openMenu' },
];

/**
 * jsdom lays out at desktop width, where CSS hides the phone menu button, so role queries
 * can't name it. Find it by the menu it controls instead.
 */
function menuButton() {
  const button = document.querySelector<HTMLButtonElement>('button[aria-controls]');
  if (!button) throw new Error('Phone menu button not found');
  return button;
}

describe('SiteHeader', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('shows the logo, language switch and WhatsApp button', async () => {
    renderWithProviders(<SiteHeader sections={[]} />);
    expect(screen.getByRole('img', { name: /Point 1 Fitness Studio/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'العربية' })).toBeInTheDocument();
    expect(await screen.findByRole('link', { name: /WhatsApp us/ })).toHaveAttribute(
      'href',
      expect.stringMatching(/^https:\/\/wa\.me\//),
    );
  });

  it('has no menu button when the page has no sections', () => {
    renderWithProviders(<SiteHeader sections={[]} />);
    expect(document.querySelector('button[aria-controls]')).toBeNull();
    expect(screen.queryByRole('navigation', { hidden: true })).not.toBeInTheDocument();
  });

  it('opens and closes the phone menu with its button', async () => {
    renderWithProviders(<SiteHeader sections={sections} />);
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(menuButton());
    expect(menuButton()).toHaveAttribute('aria-expanded', 'true');
    expect(menuButton()).toHaveAttribute('aria-label', 'Close menu');
    await userEvent.click(menuButton());
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes when a section is chosen', async () => {
    renderWithProviders(<SiteHeader sections={sections} />);
    await userEvent.click(menuButton());
    await userEvent.click(screen.getByRole('link', { name: 'Member log in', hidden: true }));
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes on Escape and returns focus to the button', async () => {
    renderWithProviders(<SiteHeader sections={sections} />);
    menuButton().style.display = 'inline-flex'; // as at phone width: jsdom won't focus hidden elements
    await userEvent.click(menuButton());
    await userEvent.keyboard('{Escape}');
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton()).toHaveFocus();
  });

  it('closes on a tap outside the header', async () => {
    renderWithProviders(
      <>
        <SiteHeader sections={sections} />
        <p>Outside</p>
      </>,
    );
    await userEvent.click(menuButton());
    await userEvent.click(screen.getByText('Outside'));
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  });
});
