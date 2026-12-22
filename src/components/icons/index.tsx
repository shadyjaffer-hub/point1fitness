import type { SVGProps } from 'react';

/** Decorative inline icons. Always aria-hidden: the control around them carries the name. */
type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'>;

function Icon({ children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      {children}
    </svg>
  );
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export function WhatsAppIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path
        {...stroke}
        d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.4z M9 8.5c0 3.5 3 6.5 6.5 6.5l1.3-1.6-2.1-1-1 .9a5 5 0 0 1-2.5-2.5l.9-1-1-2.1z"
      />
    </Icon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path {...stroke} d="M5 12.5l4.5 4.5L19 7.5" />
    </Icon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path {...stroke} d="M4 7h16M4 12h16M4 17h16" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path {...stroke} d="M6 6l12 12M18 6L6 18" />
    </Icon>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect {...stroke} x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle {...stroke} cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </Icon>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path
        {...stroke}
        d="M14.5 8H17V4.5h-2.5A3.5 3.5 0 0 0 11 8v2.5H8.5V14H11v6.5h3.5V14H17l.5-3.5h-3V8z"
      />
    </Icon>
  );
}

export function TikTokIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path {...stroke} d="M14 3.5v11.25a3.25 3.25 0 1 1-3.25-3.25 M14 3.5c.4 2.6 2.2 4.4 5 4.75" />
    </Icon>
  );
}

/* Services strip (specs/003-services-strip). */

export function PersonIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle {...stroke} cx="12" cy="8" r="3.5" />
      <path {...stroke} d="M5 20a7 7 0 0 1 14 0" />
    </Icon>
  );
}

export function DumbbellIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path {...stroke} d="M3 10v4M6.5 7.5v9M17.5 7.5v9M21 10v4M6.5 12h11" />
    </Icon>
  );
}

export function PeopleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle {...stroke} cx="9" cy="8.5" r="3" />
      <circle {...stroke} cx="16.5" cy="9.5" r="2.5" />
      <path {...stroke} d="M3 19.5a6 6 0 0 1 12 0M15 14.2a5 5 0 0 1 6 5.3" />
    </Icon>
  );
}

export function AppleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path
        {...stroke}
        d="M12 7.5c-1.5-1-5.5-1.5-6.5 2.5-1 4 1.5 10 4 10 1 0 1.5-.5 2.5-.5s1.5.5 2.5.5c2.5 0 5-6 4-10-1-4-5-3.5-6.5-2.5z M12 7.5c0-2 1-3.5 3-4"
      />
    </Icon>
  );
}

export function FemaleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle {...stroke} cx="12" cy="9" r="5" />
      <path {...stroke} d="M12 14v7M9 18h6" />
    </Icon>
  );
}

/** Points to the inline end in LTR; mirror it in RTL with CSS. */
export function ChevronIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path {...stroke} d="M9.5 6l6 6-6 6" />
    </Icon>
  );
}
