import type { ReactNode } from 'react';

/**
 * Inline line icons. They replace the Material Symbols web font, which the browser fetched from
 * Google Fonts on every visit; the site now makes no third-party requests.
 */
const PATHS: Record<string, ReactNode> = {
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  home: <path d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z" />,
  check_circle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.7 2.7L16.2 9.6" />
    </>
  ),
  badge: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="9" cy="11" r="2" />
      <path d="M6 16c.7-1.3 1.7-2 3-2s2.3.7 3 2M14.5 10h4M14.5 14h3" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4" />
    </>
  ),
  family_restroom: (
    <>
      <circle cx="8" cy="7" r="3" />
      <circle cx="17" cy="9.5" r="2.3" />
      <path d="M2.5 20.5c.8-3.4 2.9-5.3 5.5-5.3s4.7 1.9 5.5 5.3M14.6 20.5c.4-2.6 1.4-4 2.9-4s2.5 1.4 2.9 4" />
    </>
  ),
  description: (
    <>
      <path d="M6 3h8l4.5 4.5V21H6z" />
      <path d="M14 3v4.5h4.5M9 12h6.5M9 16h6.5" />
    </>
  ),
  download: <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />,
  shield_lock: (
    <>
      <path d="M12 3 19 6v5c0 4.6-3 8.6-7 10-4-1.4-7-5.4-7-10V6z" />
      <rect x="9.25" y="11" width="5.5" height="4.5" rx=".8" />
      <path d="M10.5 11V9.6a1.5 1.5 0 0 1 3 0V11" />
    </>
  ),
  shield_person: (
    <>
      <path d="M12 3 19 6v5c0 4.6-3 8.6-7 10-4-1.4-7-5.4-7-10V6z" />
      <circle cx="12" cy="10" r="2.2" />
      <path d="M8.6 16.2c.8-1.5 2-2.2 3.4-2.2s2.6.7 3.4 2.2" />
    </>
  ),
  menu_book: <path d="M3 5.5c3-1.2 6-.9 9 1.2 3-2.1 6-2.4 9-1.2V19c-3-1.1-6-.8-9 1.2-3-2-6-2.3-9-1.2zM12 6.7v13.5" />,
  assured_workload: <path d="M3 9.5 12 4l9 5.5M5 11v7M9.7 11v7M14.3 11v7M19 11v7M3 21h18" />,
  edit: <path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4" />,
  share: (
    <>
      <circle cx="18" cy="5.5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="18.5" r="2.5" />
      <path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1" />
    </>
  ),
  picture_as_pdf: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
};

export type IconName = keyof typeof PATHS;

export default function Icon({ name, size = 24, className = '' }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`inline-block shrink-0 ${className}`}
    >
      {PATHS[name]}
    </svg>
  );
}
