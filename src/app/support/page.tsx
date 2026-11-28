import { Fragment } from 'react';
import type { Metadata } from 'next';
import SitePage, { DISCLAIMER, ISSUES_URL } from '@/components/SitePage';
import { FSM_PASSPORT_INFO } from '@/data/nations';

export const metadata: Metadata = {
  title: 'Support | COFA Support',
  description: 'Help with the COFA Support website and iPhone app, where to send your FSM passport form, and FSM Embassy and consulate contacts.',
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const PHONE = /\(\d{3}\) \d{3}-\d{4}/g;

/** (691) is the FSM country code, not a US area code; every other number here is +1 (Guam included). */
function telHref(phone: string) {
  const digits = phone.replace(/\D/g, '');
  return digits.startsWith('691') ? `tel:+${digits}` : `tel:+1${digits}`;
}

/** Office entries are "address · phone · email"; show each part on its own line with tap-to-call/email links. */
function OfficeDetails({ address }: { address: string }) {
  return (
    <>
      {address.split(' · ').map((part) => {
        if (part.includes('@')) {
          return <span key={part}><a href={`mailto:${part}`}>{part}</a></span>;
        }
        const phones = part.match(PHONE);
        if (phones && phones.join(' or ') === part) {
          return (
            <span key={part}>
              {phones.map((phone, i) => (
                <Fragment key={phone}>
                  {i > 0 && ' or '}
                  <a href={telHref(phone)}>{phone}</a>
                </Fragment>
              ))}
            </span>
          );
        }
        return <span key={part}>{part}</span>;
      })}
    </>
  );
}

export default function SupportPage() {
  const [immigration, ...embassyAndConsulates] = FSM_PASSPORT_INFO.offices;

  return (
    <SitePage>
      <h1>Support</h1>
      <p className="site-page-lead">
        COFA Support is a free website and iPhone app for FSM citizens. It helps you fill out a form on your phone or
        computer and make a PDF to print and sign.
      </p>

      <section aria-labelledby="what">
        <h2 id="what">What COFA Support does</h2>
        <p>You can fill out these forms:</p>
        <ul>
          <li>FSM passport application (Form 500B)</li>
          <li>Voter registration application</li>
          <li>Absentee ballot application</li>
        </ul>
        <p>
          You type your answers, check them, and get a filled PDF. Then you print it, sign it, and send it yourself. Your
          answers stay on your device. Read our <a href={`${basePath}/privacy/`}>privacy policy</a> to learn more.
        </p>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq">Questions</h2>

        <h3>Where do I send my passport form?</h3>
        <p>Mail your signed Form 500B and your documents to:</p>
        <ul className="site-page-offices">
          <li>
            <strong>FSM Division of Immigration</strong>
            <OfficeDetails address={immigration.address} />
          </li>
        </ul>

        <h3>Does my passport form need a notary?</h3>
        <p>Yes. Sign Form 500B in front of a notary before you mail it.</p>

        <h3>Does COFA Support send my form for me?</h3>
        <p>
          No. The app and website do not submit anything to any office. They only fill out the form. You print, sign, and
          send it yourself.
        </p>

        <h3>Where do I send the election forms?</h3>
        <p>
          When you make an election PDF, you can add an instruction sheet that tells you where and how to send it. You
          can also check the <a href="https://www.fsmned.fm/PDFgallery.htm">FSM National Election Office</a>.
        </p>

        <h3>How do I delete my saved forms in the app?</h3>
        <p>
          In the app, go to <strong>Settings</strong> and tap <strong>Delete all data</strong>. You can also delete one form
          from the Saved forms list. The website does not save your answers.
        </p>
      </section>

      <section aria-labelledby="contact">
        <h2 id="contact">Get help</h2>
        <p>
          Found a problem or have an idea? Tell us on our <a href={ISSUES_URL}>GitHub issues page</a>. Issues are public,
          so please do not post personal information, such as your passport number or address.
        </p>
        <p>
          We cannot answer questions about your own application. For that, contact the FSM Division of Immigration, the
          FSM Embassy, or your nearest consulate.
        </p>
      </section>

      <section aria-labelledby="offices">
        <h2 id="offices">FSM Embassy and consulates</h2>
        <ul className="site-page-offices">
          {embassyAndConsulates.map((office) => (
            <li key={office.name}>
              <strong>{office.name}</strong>
              <OfficeDetails address={office.address} />
            </li>
          ))}
        </ul>
        <p className="site-page-note">
          Fees and processing times are estimates and may change. Contact the FSM Embassy or the nearest consulate for
          current information before submitting.
        </p>
      </section>

      <p className="site-page-disclaimer">{DISCLAIMER}</p>
    </SitePage>
  );
}
