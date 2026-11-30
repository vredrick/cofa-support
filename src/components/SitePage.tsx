import type { ReactNode } from 'react';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const ISSUES_URL = 'https://github.com/vredrick/cofa-support/issues';

export const DISCLAIMER =
  'COFA Support is an independent tool. It is not affiliated with, endorsed by, or operated by the Government of the Federated States of Micronesia or any government agency.';

/** Footer links shared by the home page and the reading pages. */
export function FooterLinks() {
  return (
    <nav className="library-footer-links" aria-label="Site links">
      <a href={`${basePath}/`}>Home</a>
      <a href={`${basePath}/#forms`}>Web forms</a>
      <a href={`${basePath}/support/`}>Support</a>
      <a href={`${basePath}/privacy/`}>Privacy policy</a>
    </nav>
  );
}

/** Header, footer and reading width for plain content pages such as Privacy and Support. */
export default function SitePage({ children }: { children: ReactNode }) {
  return (
    <div className="forms-home">
      <a href="#content" className="skip-link">Skip to content</a>
      <header className="library-header">
        <div className="library-header-inner">
          <a href={`${basePath}/`} className="library-brand" aria-label="COFA Support home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${basePath}/cofa-supports-logo.svg`} width="36" height="36" alt="" />
            <span>COFA Support</span>
          </a>
          <nav className="site-nav" aria-label="Main navigation">
            <a href={`${basePath}/`}>The app</a>
            <a href={`${basePath}/#forms`}>Web forms</a>
          </nav>
        </div>
      </header>
      <main id="content" className="site-page-main" tabIndex={-1}>
        {children}
      </main>
      <footer className="library-footer">
        <p>{DISCLAIMER}</p>
        <FooterLinks />
      </footer>
    </div>
  );
}
