import { render, screen } from '@testing-library/react';
import i18n from '../i18n';
import { SocialLinks } from './SocialLinks';

describe('SocialLinks', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('shows only the networks with a profile, opening in a new tab', () => {
    render(<SocialLinks socials={{ instagram: 'https://www.instagram.com/example' }} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAccessibleName(/Instagram/);
    expect(links[0]).toHaveAttribute('target', '_blank');
    expect(links[0]).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it('renders nothing when no profiles are set', () => {
    const { container } = render(<SocialLinks socials={{}} />);
    expect(container).toBeEmptyDOMElement();
  });
});
