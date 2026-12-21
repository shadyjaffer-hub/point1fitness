import { render, screen } from '@testing-library/react';
import i18n from '../../i18n';
import type { PageSection } from '../../routes/public/sections';
import { SectionMenu } from './SectionMenu';

// Test-only sections (FR-017): real section labels arrive with features 002–011.
const sections: PageSection[] = [
  { id: 'first', labelKey: 'footer.memberLogin' },
  { id: 'second', labelKey: 'header.openMenu' },
];

describe('SectionMenu', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('links to each section in page order', () => {
    render(<SectionMenu sections={sections} label="Sections" />);
    const links = screen.getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['#first', '#second']);
    expect(links[0]).toHaveTextContent('Member log in');
  });

  it('renders nothing when the page has no sections', () => {
    const { container } = render(<SectionMenu sections={[]} label="Sections" />);
    expect(container).toBeEmptyDOMElement();
  });
});
