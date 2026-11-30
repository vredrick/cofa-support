'use client';

import { FORMS } from '@/data/forms';
import { APP_FACTS, APP_SCREENSHOTS, APP_STORE_BADGE, APP_STORE_URL, type AppScreenshot } from '@/data/app';
import { DISCLAIMER, FooterLinks } from '@/components/SitePage';

interface LandingPageProps { onStartApplication: () => void; }
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const I94_URL = 'https://i94.cbp.dhs.gov/';

function DocumentIcon() {
  return (
    <svg width="32" height="38" viewBox="0 0 32 38" fill="none" aria-hidden="true">
      <path d="M4 1.5h16l10 10V35a1.5 1.5 0 0 1-1.5 1.5h-25A1.5 1.5 0 0 1 2 35V3A1.5 1.5 0 0 1 4 1.5Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M20 2v8a2 2 0 0 0 2 2h7M9 17h14M9 23h14M9 29h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <rect x="6" y="2.5" width="12" height="19" rx="3" />
      <path d="M10.5 18.5h3" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/**
 * Apple's badge only once the app is live (Apple: it must link to the App Store page). Until
 * then, plain text that does not imitate the badge.
 */
function AppStoreStatus() {
  if (APP_STORE_URL) {
    return (
      <a className="store-badge" href={APP_STORE_URL}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${basePath}${APP_STORE_BADGE}`} alt="Download on the App Store" height="54" />
      </a>
    );
  }
  return (
    <p className="store-soon">
      <PhoneIcon />
      <span>Coming soon to the App Store</span>
    </p>
  );
}

/** A real app screenshot, or a marked slot until one is supplied. Never a mock-up. */
function ScreenshotSlot({ shot }: { shot: AppScreenshot }) {
  if (shot.src) {
    return (
      <figure className="shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${basePath}${shot.src}`} alt={`COFA Support app screen: ${shot.caption}`} width="1320" height="2868" loading="lazy" />
      </figure>
    );
  }
  return (
    <figure className="shot shot-placeholder" data-screenshot-slot={shot.number}>
      <div className="shot-frame">
        <span className="shot-number">Screenshot {shot.number} of {APP_SCREENSHOTS.length}</span>
        <span className="shot-caption">{shot.caption}</span>
        <span className="shot-note">App screenshot coming soon</span>
      </div>
    </figure>
  );
}

export default function LandingPage({ onStartApplication }: LandingPageProps) {
  const [hero, ...features] = APP_SCREENSHOTS;

  return (
    <div className="forms-home">
      <a href="#app" className="skip-link">Skip to content</a>
      <header className="library-header">
        <div className="library-header-inner">
          <a href={`${basePath}/`} className="library-brand" aria-label="COFA Support home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${basePath}/cofa-supports-logo.svg`} width="36" height="36" alt="" />
            <span>COFA Support</span>
          </a>
          <nav className="site-nav" aria-label="Main navigation">
            <a href="#forms">Web forms</a>
            <a href={`${basePath}/support/`}>Support</a>
          </nav>
        </div>
      </header>

      <main id="app" tabIndex={-1}>
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-inner">
            <div className="hero-text">
              <p className="hero-eyebrow">{hero.topic}</p>
              <h1 id="page-title">{hero.caption}</h1>
              <p className="hero-lead">
                Fill out your FSM passport application, get your I-94 record, and prepare FSM election forms on your
                iPhone. Print, sign, and send.
              </p>
              <AppStoreStatus />
              <ul className="hero-facts" aria-label="At a glance">
                <li>Free</li>
                <li>No account</li>
                <li>No ads</li>
              </ul>
              <p className="hero-web">
                No iPhone? <a href="#forms">Fill out the form in your browser</a>.
              </p>
            </div>
            <ScreenshotSlot shot={hero} />
          </div>
        </section>

        <section className="features" aria-labelledby="features-title">
          <h2 id="features-title" className="sr-only">What the app does</h2>
          {features.map((shot) => (
            <article
              key={shot.number}
              className={`feature${shot.topic === 'Privacy' ? ' feature-privacy' : ''}`}
              aria-labelledby={`feature-${shot.number}`}
            >
              <div className="feature-inner">
                <div className="feature-text">
                  <p className="feature-topic">{shot.topic}</p>
                  <h3 id={`feature-${shot.number}`}>{shot.caption}</h3>
                  {shot.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {shot.topic === 'Privacy' && (
                    <p>
                      Anonymous usage counts help improve the app. They never include what you type. Read the{' '}
                      <a href={`${basePath}/privacy/`}>privacy policy</a>.
                    </p>
                  )}
                </div>
                <ScreenshotSlot shot={shot} />
              </div>
            </article>
          ))}
        </section>

        <section className="app-facts" aria-labelledby="facts-title">
          <div className="app-facts-inner">
            <h2 id="facts-title">Made for your phone</h2>
            <p className="app-facts-lead">Free. No ads. No in-app purchases.</p>
            <ul>
              {APP_FACTS.map((fact) => (
                <li key={fact}><CheckIcon /><span>{fact}</span></li>
              ))}
            </ul>
            <div className="submit-note">
              <h3>You submit the form yourself</h3>
              <p>
                The app prepares your forms. It does not send anything to any government office for you. Sign the printed
                form and submit it to the right office, following that office&apos;s instructions.
              </p>
            </div>
            <AppStoreStatus />
          </div>
        </section>

        <section id="forms" className="web-forms" aria-labelledby="forms-title" tabIndex={-1}>
          <div className="web-forms-inner">
            <h2 id="forms-title">No iPhone? Fill out the form in your browser</h2>
            <p className="web-forms-lead">
              On an Android phone or a computer, use the web forms. They fill in the same forms as the app. Your answers stay
              in your browser and are not saved, so download your PDF before you leave the page.
            </p>
            <ul className="library-list">
              {FORMS.map((form) => (
                <li key={form.id} className="library-row">
                  <div className="library-document"><DocumentIcon /></div>
                  <div className="library-form-info"><h3>{form.title}</h3><p>{form.description}</p></div>
                  <span className="library-category">{form.category}</span>
                  {form.id === 'passport' ? (
                    <button type="button" className="library-fill" onClick={onStartApplication} aria-label={`Fill form: ${form.title}`}>Fill form <span aria-hidden="true">→</span></button>
                  ) : (
                    <a className="library-fill" href={`${basePath}${form.href}`} aria-label={`Fill form: ${form.title}`}>Fill form <span aria-hidden="true">→</span></a>
                  )}
                </li>
              ))}
            </ul>
            <p className="web-forms-note">
              Need your I-94 record? Get it free on the official <a href={I94_URL}>U.S. CBP I-94 website</a>.
            </p>
          </div>
        </section>
      </main>

      <footer className="library-footer">
        <p>{DISCLAIMER}</p>
        <FooterLinks />
      </footer>
    </div>
  );
}
