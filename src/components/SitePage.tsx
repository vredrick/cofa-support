import type { ReactNode } from 'react';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const ISSUES_URL = 'https://github.com/vredrick/cofa-support/issues';

export const DISCLAIMER =
  'COFA Support is an independent tool. It is not affiliated with, endorsed by, or operated by the Government of the Federated States of Micronesia or any government agency.';

/** Footer links shared by the home page and the reading pages. */
export function FooterLinks() {
  return (
    <nav className="footer-links" aria-label="Site links">
      <a href={`${basePath}/`}>Home</a>
      <a href={`${basePath}/#forms`}>Web forms</a>
      <a href={`${basePath}/support/`}>Support</a>
      <a href={`${basePath}/privacy/`}>Privacy policy</a>
    </nav>
  );
}

/** Logo home link and the one big "Web forms" button, on every page. */
export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a href={`${basePath}/`} className="brand" aria-label="COFA Support home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${basePath}/cofa-supports-logo.svg`} width="29" height="40" alt="" />
          <span>COFA Support</span>
        </a>
        <nav aria-label="Main navigation">
          <a className="header-button" href={`${basePath}/#forms`}>Web forms</a>
        </nav>
      </div>
    </header>
  );
}

/** Header, footer and reading width for plain content pages such as Privacy and Support. */
export default function SitePage({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <a href="#content" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="content" className="site-page-main" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <p>{DISCLAIMER}</p>
          <FooterLinks />
        </div>
      </footer>
    </div>
  );
}
