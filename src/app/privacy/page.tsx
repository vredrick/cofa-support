import type { Metadata } from 'next';
import SitePage, { DISCLAIMER, ISSUES_URL } from '@/components/SitePage';

export const metadata: Metadata = {
  title: 'Privacy Policy | COFA Support',
  description: 'How the COFA Support website and iPhone app handle your information. Your form answers stay on your device.',
};

const CONTENT_URL = 'https://cofasupport.com/content/fsm.json';

export default function PrivacyPage() {
  return (
    <SitePage>
      <h1>Privacy Policy</h1>
      <p className="site-page-lead">
        This policy covers the COFA Support website and the COFA Support app for iPhone. COFA Support is a free tool
        that helps FSM citizens fill out forms and make a PDF to print.
      </p>
      <p className="site-page-meta">Effective date: December 1, 2026</p>

      <div className="site-page-summary">
        <h2>The short version</h2>
        <ul>
          <li>There is no account. You never sign up or log in.</li>
          <li>Your form answers stay on your phone or computer. We never see them.</li>
          <li>We do not sell your information, show ads, or track you across other apps or websites.</li>
          <li>COFA Support does not send your forms to any office. You print, sign, and send them yourself.</li>
          <li>
            If you sign up on the website for an email when the app is released, we keep your email address only until we
            send that one email.
          </li>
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
        <p>
          The website has no analytics, no ads, and no tracking cookies, and it does not track your visits. The only thing
          the website keeps is an email address you choose to give for the release email, described below.
        </p>
        <h3>Hosting</h3>
        <p>
          The website is hosted on GitHub Pages. Like most web hosts, GitHub may record basic technical details, such as
          your IP address, when your browser loads a page. See{' '}
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub&apos;s privacy statement</a>.
        </p>
        <p>
          The website&apos;s fonts and icons come from cofasupport.com itself. Pages do not load anything from other
          websites unless you follow a link. The release email form sends your address to signup.cofasupport.com, our
          own sign-up service, and only when you tap Notify me.
        </p>
        <h3>Sharing and email</h3>
        <p>
          Your PDF only leaves your device if you choose to download, share, or email it. When you share, your device&apos;s
          share menu sends it to the person or app you pick. When you email a form, you send it from your own email app.
        </p>
      </section>

      <section aria-labelledby="release-email">
        <h2 id="release-email">Release email sign-up (website)</h2>
        <p>
          On the home page you can give your email address to get one email when the COFA Support app is on the App
          Store. Signing up is up to you. You do not need to sign up to use the website.
        </p>
        <p>
          If you sign up, your email address is stored in private storage with Vercel, the hosting provider for this
          sign-up form. Like most web hosts, Vercel may record basic technical details, such as your IP address, when the
          form sends your address. See <a href="https://vercel.com/legal/privacy-policy">Vercel&apos;s privacy policy</a>.
        </p>
        <p>
          We use your address only to send that one email when COFA Support is released on the App Store. Then we delete
          it. We never share or sell your address.
        </p>
        <p>
          To have your address removed sooner, ask on our <a href={ISSUES_URL}>GitHub issues page</a>. Issues are public,
          so do not post your email address there. Say that you want your sign-up removed, and we will reply there to
          arrange it privately.
        </p>
      </section>

      <section aria-labelledby="app">
        <h2 id="app">The iPhone app</h2>
        <h3>What the app saves on your iPhone</h3>
        <p>The app saves these on your iPhone, so you can come back to them:</p>
        <ul>
          <li>forms you have started, and the PDFs the app made</li>
          <li>My info: details you save for yourself and your family</li>
          <li>Documents: photos or PDFs you add, such as a copy of your passport</li>
          <li>I-94 copies: the record from the CBP website, saved as a PDF</li>
        </ul>
        <p>
          All of these are encrypted (locked) with AES-256-GCM. The key that unlocks them is kept in the iOS Keychain. It
          stays on this iPhone only and works only while your iPhone is unlocked. The app never uploads any of them to us
          or to any cloud service.
        </p>
        <p>
          You can also turn on a Face ID lock for My info and Documents in Settings. It is off unless you turn it on.
        </p>
        <p>
          Signatures you draw and document copies you add to an election form are never saved. A PDF leaves your iPhone
          only when you choose Share, Print, Save to Files, or Email. Your Light or Dark appearance choice and the Face ID
          lock setting are also saved on your iPhone.
        </p>

        <h3>What the app sends online</h3>
        <p>
          The forms work without the internet. When the app is online, it does three small things on its own. None of them sends
          your answers, names, contact details, passport details, files, or photos.
        </p>
        <p>
          <strong>1. Check for updated passport information.</strong> About once a day, the app downloads a public file of
          FSM passport fees, requirements, processing times, and office addresses from GitHub Pages (
          <a href={CONTENT_URL}>{CONTENT_URL}</a>). The app does not send any personal information with this request.
          GitHub may record basic technical details, such as your IP address, as described above.
        </p>
        <p>
          <strong>2. Check for app updates.</strong> To get fixes to the app itself, the app asks Expo, the service the app
          is built with, for a newer version. This check goes to Expo&apos;s update service (expo.dev) and sends none of
          your answers or personal details, only technical information such as the app version and iOS version. That
          request includes the app version, the iOS version, and a random ID that
          Expo makes for this install of the app, so it can count installs. After a crash, the next request also includes
          the error message. The random ID is not your name, your Apple ID, or your device&apos;s advertising ID, and we do
          not link it to you. See{' '}
          <a href="https://expo.dev/privacy">Expo&apos;s privacy policy</a>.
        </p>
        <p>
          <strong>3. Anonymous usage counts.</strong> The app sends a short, fixed list of anonymous events to a service
          called Aptabase. This helps us find where the passport form is confusing. The events are:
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
          Usage events never include what you type, files, or photos. They do not use your device&apos;s advertising ID or
          any lasting device ID, and they are not linked to you. Election forms send no usage events at all.
        </p>
        <p>
          On the App Store, this appears as &ldquo;Data Not Linked to You: Usage Data, Diagnostics, Identifiers&rdquo;. The
          identifier is Expo&apos;s random install ID. Nothing the app sends is used to track you.
        </p>

        <h3>Getting your I-94 record</h3>
        <p>
          When you choose to get your I-94 record, the app opens the official U.S. CBP website (
          <a href="https://i94.cbp.dhs.gov/">i94.cbp.dhs.gov</a>) inside the app. The details you enter for it, such as
          your name, date of birth, and passport number, go only to CBP&apos;s website, and only when you tap to fill them
          in. They are not sent to us. The CBP page may load Google&apos;s reCAPTCHA to check that you are a person.
          CBP&apos;s own privacy policy applies to that website, and Google&apos;s applies to reCAPTCHA.
        </p>

        <h3>Email and other links</h3>
        <p>
          If you choose Email on a signed voter registration, the app opens Apple Mail with the PDF attached. Nothing is
          sent until you tap Send. If you open another website from the app, that website&apos;s own privacy policy
          applies.
        </p>
      </section>

      <section aria-labelledby="delete">
        <h2 id="delete">How to delete your data</h2>
        <h3>In the app</h3>
        <ul>
          <li>
            Go to <strong>Settings</strong> and tap <strong>Delete all data</strong>. This erases every saved form, saved
            person, document, I-94 copy and PDF the app made, and the encryption key. It also resets the appearance
            setting and turns off the Face ID lock.
          </li>
          <li>You can also delete one saved form, person, or document on its own.</li>
          <li>Deleting the app removes everything it saved on your iPhone.</li>
          <li>
            PDFs you saved to Files, printed, or shared are outside the app. Delete those copies yourself.
          </li>
        </ul>
        <p>
          Usage events and Expo&apos;s install ID are not linked to you, so we cannot find or delete them for one person.
        </p>
        <h3>On the website</h3>
        <p>
          The website keeps nothing except a release email sign-up, if you made one. We delete those addresses after
          the release email is sent. To have yours removed sooner, see{' '}
          <a href="#release-email">Release email sign-up</a> above. Close the page to clear your form answers. Delete any PDF
          you downloaded from your device yourself.
        </p>
      </section>

      <section aria-labelledby="children">
        <h2 id="children">Children</h2>
        <p>
          COFA Support is not made for children under 13. Apart from an email address someone chooses to give for the
          release email, we do not ask for or collect personal information, and we do not knowingly collect it from
          children.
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
