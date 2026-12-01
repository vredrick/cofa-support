'use client';

import type { ReactNode } from 'react';
import { FORMS } from '@/data/forms';
import { APP_FACTS, APP_SCREENSHOTS, APP_STORE_BADGE, APP_STORE_URL, type AppScreenshot } from '@/data/app';
import { DISCLAIMER, FooterLinks, SiteHeader } from '@/components/SitePage';
import ReleaseSignup from '@/components/ReleaseSignup';

interface LandingPageProps { onStartApplication: () => void; }
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const I94_URL = 'https://i94.cbp.dhs.gov/';

/** Inline line icons; stroke follows the text colour. */
function Svg({ size, children, viewBox = '0 0 24 24' }: { size: number; children: ReactNode; viewBox?: string }) {
  return (
    <svg className="ic" width={size} height={size} viewBox={viewBox} aria-hidden="true">
      {children}
    </svg>
  );
}
const PhoneIcon = () => <Svg size={26}><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M10.5 18.5h3" /></Svg>;
const CheckIcon = ({ size = 22 }: { size?: number }) => <Svg size={size}><path d="M5 12.5l4.5 4.5L19 7.5" /></Svg>;
const ArrowIcon = () => <Svg size={30}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>;
const DocumentIcon = () => (
  <svg className="ic doc" width="34" height="40" viewBox="0 0 32 38" aria-hidden="true">
    <path d="M4 1.5h16l10 10V35a1.5 1.5 0 0 1-1.5 1.5h-25A1.5 1.5 0 0 1 2 35V3A1.5 1.5 0 0 1 4 1.5Z" />
    <path d="M20 2v8a2 2 0 0 0 2 2h7M9 17h14M9 23h14M9 29h11" />
  </svg>
);

/** The three big buttons near the top. They jump to the matching section below. */
const TASKS = [
  { label: 'Fill out my passport application', anchor: 'passport', icon: <Svg size={30}><rect x="5" y="3" width="14" height="18" rx="2" /><circle cx="12" cy="10" r="3" /><path d="M9 16h6" /></Svg> },
  { label: 'Get my I-94 record', anchor: 'i94', icon: <Svg size={30}><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></Svg> },
  { label: 'Fill out my voter registration', anchor: 'voting', icon: <Svg size={30}><path d="M4 12h16v8H4zM8 12V4h8v8M10 8h4" /></Svg> },
] as const;

/**
 * Apple's badge only once the app is live (Apple: it must link to the App Store page). Until
 * then, plain text that does not imitate the badge.
 */
function AppStoreStatus() {
  if (APP_STORE_URL) {
    return (
      <a className="store-badge" href={APP_STORE_URL}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${basePath}${APP_STORE_BADGE}`} alt="Download on the App Store" height="60" />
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

/** Widths of the WebP files in public/screenshots/. The frame shows 276px (216px on phones), so 900 covers 3x screens. */
const SHOT_WIDTHS = [300, 600, 900] as const;

/** A real app screenshot in a phone frame, or a marked slot until one is supplied. Never a mock-up. */
function ScreenshotSlot({ shot, priority = false }: { shot: AppScreenshot; priority?: boolean }) {
  if (shot.src) {
    const file = (width: number) => `${basePath}${shot.src}-${width}.webp`;
    return (
      <figure className="shot">
        <div className="shot-screen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={file(600)}
            srcSet={SHOT_WIDTHS.map((width) => `${file(width)} ${width}w`).join(', ')}
            sizes="(max-width: 820px) 216px, 276px"
            alt={shot.alt}
            width="1320"
            height="2868"
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
          />
        </div>
      </figure>
    );
  }
  return (
    <figure className="shot" data-screenshot-slot={shot.number}>
      <div className="shot-screen">
        <div className="shot-slot">
          <b>App screenshot {shot.number} of {APP_SCREENSHOTS.length}</b>
          <span>{shot.caption}</span>
        </div>
      </div>
    </figure>
  );
}

export default function LandingPage({ onStartApplication }: LandingPageProps) {
  const [hero, ...features] = APP_SCREENSHOTS;

  return (
    <div className="site">
      <a href="#app" className="skip-link">Skip to content</a>
      <SiteHeader />

      <main id="app" tabIndex={-1}>
        <section className="hero" aria-labelledby="page-title">
          <div className="wrap">
            <div>
              <p className="eyebrow">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${basePath}/app-icon.svg`} width="52" height="52" alt="" />
                <span>{hero.topic}</span>
              </p>
              <h1 id="page-title">{hero.caption}</h1>
              <p className="lead">
                Fill out your FSM passport application, get your I-94 record, and prepare FSM election forms on your
                iPhone. Print, sign, and send.
              </p>
              {APP_STORE_URL ? <AppStoreStatus /> : <ReleaseSignup />}
              <ul className="facts3" aria-label="At a glance">
                <li><CheckIcon />Free</li>
                <li><CheckIcon />No account</li>
                <li><CheckIcon />No ads</li>
              </ul>
              <p className="webnote">
                No iPhone? <a href="#forms">Fill out the form in your browser</a>.
              </p>
            </div>
            <ScreenshotSlot shot={hero} priority />
          </div>
        </section>

        <section className="choose" aria-labelledby="choose-title">
          <div className="wrap">
            <h2 id="choose-title">What do you want to do?</h2>
            <ul className="tiles">
              {TASKS.map((task) => (
                <li key={task.anchor}>
                  <a className="tile" href={`#${task.anchor}`}>
                    <span className="tile-icon">{task.icon}</span>
                    <span className="tile-label"><span>{task.label}</span><ArrowIcon /></span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="alt-link">No iPhone? <a href="#forms">Fill out the form in your browser</a>.</p>
          </div>
        </section>

        {features.map((shot) => {
          const tone = shot.topic === 'Privacy' ? ' feature-dark' : shot.number % 2 === 0 ? ' feature-alt' : '';
          return (
            <article
              key={shot.number}
              id={shot.anchor}
              className={`feature${tone}`}
              aria-labelledby={`feature-${shot.number}`}
              tabIndex={shot.anchor ? -1 : undefined}
            >
              <div className="wrap">
                <div className="feature-text">
                  <p className="tag">{shot.topic}</p>
                  <h2 id={`feature-${shot.number}`}>{shot.caption}</h2>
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
          );
        })}

        <section className="app-facts" aria-labelledby="facts-title">
          <div className="wrap">
            <h2 id="facts-title">Made for your phone</h2>
            <p className="sub">Free. No ads. No in-app purchases.</p>
            <ul className="factlist">
              {APP_FACTS.map((fact) => (
                <li key={fact}><span className="tick"><CheckIcon size={20} /></span><span>{fact}</span></li>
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
          <div className="wrap">
            <h2 id="forms-title">No iPhone? Fill out the form in your browser</h2>
            <p className="sub">
              On an Android phone or a computer, use the web forms. They fill in the same forms as the app. Your answers stay
              in your browser and are not saved, so download your PDF before you leave the page.
            </p>
            <ul className="formrows">
              {FORMS.map((form) => (
                <li key={form.id} className="frow">
                  <DocumentIcon />
                  <div className="frow-text"><h3>{form.title}</h3><p>{form.description}</p></div>
                  {form.id === 'passport' ? (
                    <button type="button" className="frow-go" onClick={onStartApplication} aria-label={`Fill form: ${form.title}`}>Fill form <span aria-hidden="true">→</span></button>
                  ) : (
                    <a className="frow-go" href={`${basePath}${form.href}`} aria-label={`Fill form: ${form.title}`}>Fill form <span aria-hidden="true">→</span></a>
                  )}
                </li>
              ))}
            </ul>
            <p className="note">
              Need your I-94 record? Get it free on the official <a href={I94_URL}>U.S. CBP I-94 website</a>.
            </p>
          </div>
        </section>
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
