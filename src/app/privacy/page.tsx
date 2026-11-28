import type { Metadata } from 'next';
import SitePage, { DISCLAIMER, ISSUES_URL } from '@/components/SitePage';

export const metadata: Metadata = {
  title: 'Privacy Policy | COFA Support',
  description: 'How the COFA Support website and iPhone app handle your information. Your form answers stay on your device.',
};

const CONTENT_URL = 'https://vredrick.github.io/cofa-support/content/fsm.json';

export default function PrivacyPage() {
  return (
    <SitePage>
      <h1>Privacy Policy</h1>
      <p className="site-page-lead">
        This policy covers the COFA Support website and the COFA Support app for iPhone. COFA Support is a free tool
        that helps FSM citizens fill out forms and make a PDF to print.
      </p>
      <p className="site-page-meta">Effective date: November 28, 2026</p>

      <div className="site-page-summary">
        <h2>The short version</h2>
        <ul>
          <li>There is no account. You never sign up or log in.</li>
          <li>Your form answers stay on your phone or computer. We never see them.</li>
          <li>We do not sell your information, show ads, or track you across other apps or websites.</li>
          <li>COFA Support does not send your forms to any office. You print, sign, and send them yourself.</li>
        </ul>
      </div>

      <section aria-labelledby="website">
        <h2 id="website">The website</h2>
        <h3>Your answers</h3>
        <p>
          When you fill out a form on the website, your answers, any signature you draw, and any document copies you add
          are handled inside your web browser. They are not sent to us or to any server.
        </p>
        <p>
          The website does not save your answers. When you close or reload the page, they are gone. Download your PDF
          before you leave.
        </p>
        <h3>No analytics or cookies</h3>
        <p>The website has no analytics, no ads, and no tracking cookies. It does not keep anything about you between visits.</p>
        <h3>Hosting and icons</h3>
        <p>
          The website is hosted on GitHub Pages. Like most web hosts, GitHub may record basic technical details, such as
          your IP address, when your browser loads a page. See{' '}
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub&apos;s privacy statement</a>.
        </p>
        <p>
          Some icons on the website load from Google Fonts. Your browser asks Google for the icon file, so Google can see
          your IP address. Your form answers are never part of that request.
        </p>
        <h3>Sharing and email</h3>
        <p>
          Your PDF only leaves your device if you choose to download, share, or email it. When you share, your device&apos;s
          share menu sends it to the person or app you pick. When you email a form, you send it from your own email app.
        </p>
      </section>

      <section aria-labelledby="app">
        <h2 id="app">The iPhone app</h2>
        <h3>What stays on your iPhone</h3>
        <ul>
          <li>
            The app saves your answers on your iPhone so you can finish later. Saved forms are encrypted (locked) with
            AES-256-GCM.
          </li>
          <li>
            The key that unlocks them is kept in the iOS Keychain. It stays on this iPhone only and works only while your
            iPhone is unlocked.
          </li>
          <li>The app never uploads your saved forms to us or to any cloud service.</li>
          <li>Signatures you draw and document copies you add to an election form are never saved.</li>
          <li>
            PDFs are made on your iPhone. A PDF leaves your iPhone only when you choose Share, Print, Save to Files, or
            Email.
          </li>
          <li>Your Light or Dark appearance choice is also saved on your iPhone.</li>
        </ul>

        <h3>What the app sends online</h3>
        <p>The app works without the internet. When it is online, it may do two small things. Neither one sends your answers.</p>
        <p>
          <strong>1. Check for updated passport information.</strong> About once a day, the app downloads a public file of
          FSM passport fees, requirements, processing times, and office addresses from GitHub Pages (
          <a href={CONTENT_URL}>{CONTENT_URL}</a>). The app does not send any personal information with this request.
          GitHub may record basic technical details, such as your IP address, as described above.
        </p>
        <p>
          <strong>2. Anonymous usage counts.</strong> Versions of the app that are set up for it send a short, fixed list of
          anonymous events to a service called Aptabase. This helps us find where the passport form is confusing. The
          events are:
        </p>
        <ul>
          <li>the app was opened</li>
          <li>the passport form was started, a step was finished (with the time spent on it), or the form was left unfinished</li>
          <li>which fields needed fixing, by field name only (for example, &ldquo;email&rdquo;), never what you typed</li>
          <li>a saved form was saved or opened again</li>
          <li>a PDF was made (with how long it took and whether it worked), shared, saved, or printed</li>
          <li>the I-94 help was opened, or its link to the U.S. CBP website was tapped</li>
        </ul>
        <p>
          Each event also includes the app version, the iOS version, and a random session number that is not saved and
          changes after an hour without use.
        </p>
        <p>
          Usage events never include your answers, names, contact details, passport details, files, or photos. They do
          not use your device&apos;s advertising ID or any lasting device ID, and they are not linked to you. The app does
          not send crash reports. Election forms send no usage events at all.
        </p>

        <h3>Email and links</h3>
        <p>
          If you choose Email on a signed voter registration, the app opens Apple Mail with the PDF attached. Nothing is
          sent until you tap Send. If you open a website from the app, such as the U.S. CBP I-94 site, that website&apos;s
          own privacy policy applies.
        </p>
      </section>

      <section aria-labelledby="delete">
        <h2 id="delete">How to delete your data</h2>
        <h3>In the app</h3>
        <ul>
          <li>
            Go to <strong>Settings</strong> and tap <strong>Delete all data</strong>. This erases every saved form, the
            encryption key, and the PDFs the app made, and resets the appearance setting.
          </li>
          <li>You can also delete one saved form from the Saved forms list.</li>
          <li>Deleting the app removes its saved forms from your iPhone.</li>
          <li>
            PDFs you saved to Files, printed, or shared are outside the app. Delete those copies yourself.
          </li>
        </ul>
        <p>
          Usage events are anonymous and are not linked to you, so we cannot find or delete them for one person.
        </p>
        <h3>On the website</h3>
        <p>
          The website keeps nothing, so there is nothing to delete. Close the page to clear your answers. Delete any PDF
          you downloaded from your device yourself.
        </p>
      </section>

      <section aria-labelledby="children">
        <h2 id="children">Children</h2>
        <p>
          COFA Support is not made for children under 13. Because we do not collect personal information, we do not
          knowingly collect it from children.
        </p>
      </section>

      <section aria-labelledby="changes">
        <h2 id="changes">Changes to this policy</h2>
        <p>If we change how COFA Support handles information, we will update this page and the effective date above.</p>
      </section>

      <section aria-labelledby="contact">
        <h2 id="contact">Contact us</h2>
        <p>
          Ask a question or report a problem on our <a href={ISSUES_URL}>GitHub issues page</a>. Issues are public, so
          please do not post personal information, such as your passport number or address.
        </p>
      </section>

      <p className="site-page-disclaimer">{DISCLAIMER}</p>
    </SitePage>
  );
}
