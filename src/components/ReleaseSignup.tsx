'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { RELEASE_SIGNUP_URL } from '@/data/app';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

type Status = 'idle' | 'sending' | 'done' | 'invalid' | 'failed';

const MESSAGES: Record<Status, string> = {
  idle: '',
  sending: 'Signing you up…',
  done: 'You’re on the list. We’ll email you once when it’s out.',
  invalid: 'That email address doesn’t look right. Check it and try again.',
  failed: 'Sorry, we couldn’t sign you up just now. Check your internet connection and try again.',
};

/**
 * "Email me when it's out", shown until the app is on the App Store. The address goes to the
 * site's own sign-up service only when the person taps the button; the privacy policy's
 * #release-email section describes what happens to it. The form stays disabled until this
 * script runs, so without JavaScript it never posts the address anywhere.
 */
export default function ReleaseSignup() {
  const id = useId();
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const emailRef = useRef<HTMLInputElement>(null);
  const trapRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => setReady(true), []);
  // The form is replaced by the thank-you message, so move focus there rather than losing it.
  useEffect(() => {
    if (status === 'done') statusRef.current?.focus();
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(RELEASE_SIGNUP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailRef.current?.value.trim() ?? '', website: trapRef.current?.value ?? '' }),
        signal: controller.signal,
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (response.ok && result?.ok) {
        setStatus('done');
      } else if (result?.error === 'invalid_email') {
        setStatus('invalid');
        emailRef.current?.focus();
      } else {
        setStatus('failed');
      }
    } catch {
      setStatus('failed');
    } finally {
      clearTimeout(timer);
    }
  }

  const sending = status === 'sending';
  const problem = status === 'invalid' || status === 'failed';

  return (
    <section className="signup" aria-labelledby={`${id}-title`}>
      <p className="signup-soon">
        <svg className="ic" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="6" y="2.5" width="12" height="19" rx="3" />
          <path d="M10.5 18.5h3" />
        </svg>
        Coming soon to the App Store
      </p>
      <h2 id={`${id}-title`}>Get an email when it’s on the App Store</h2>
      {status !== 'done' && (
        <form className="signup-form" onSubmit={submit} method="post">
          <fieldset disabled={!ready}>
            <label htmlFor={`${id}-email`}>Your email address</label>
            <div className="signup-row">
              <input
                ref={emailRef}
                id={`${id}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                autoCapitalize="none"
                spellCheck={false}
                aria-invalid={status === 'invalid' || undefined}
                aria-describedby={`${id}-note`}
              />
              <button type="submit" aria-disabled={sending || undefined}>
                {sending ? 'Sending…' : 'Notify me'}
              </button>
            </div>
            {/* Honeypot: hidden from people and screen readers; bots that fill it are ignored. */}
            <div className="signup-trap" aria-hidden="true">
              <label htmlFor={`${id}-website`}>Website</label>
              <input ref={trapRef} id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>
          </fieldset>
          <noscript>
            <p className="signup-status">To sign up, turn on JavaScript in your browser.</p>
          </noscript>
        </form>
      )}
      <p
        ref={statusRef}
        className={`signup-status${problem ? ' is-problem' : ''}${status === 'done' ? ' is-done' : ''}`}
        role="status"
        aria-live="polite"
        tabIndex={-1}
      >
        {MESSAGES[status]}
      </p>
      <p className="signup-note" id={`${id}-note`}>
        One email when the app is released. Then we delete your address.{' '}
        <a href={`${basePath}/privacy/#release-email`}>How we handle it</a>
      </p>
    </section>
  );
}
