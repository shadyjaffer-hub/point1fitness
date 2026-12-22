import { screen } from '@testing-library/react';
import i18n from '../../i18n';
import { renderWithProviders } from '../../test/render';
import HomePage from './HomePage';
import { PAGE_SECTIONS } from './sections';

describe('HomePage', () => {
  it('renders every section the menus and tiles link to, in menu order', async () => {
    await i18n.changeLanguage('en');
    const { container } = renderWithProviders(<HomePage />);
    // Wait for real content, not the loading placeholders.
    await screen.findByRole('list', { name: 'Every week' });
    const registered = PAGE_SECTIONS.map((section) => section.id);
    const rendered = [...container.querySelectorAll('section[id]')]
      .map((section) => section.id)
      .filter((id) => registered.includes(id));
    expect(rendered).toEqual(registered);
  });
});
