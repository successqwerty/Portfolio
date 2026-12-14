import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { MailOutlineIcon, PaperPlaneIcon } from './Icons';
import { SocialButtons } from './SocialButtons';
import { ScrambleText } from './ScrambleText';

type SubmitState = 'idle' | 'sending' | 'sent' | 'error';

export const ContactSection: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    message: false,
  });
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorDetail, setErrorDetail] = useState('');
  const [needsMailtoFallback, setNeedsMailtoFallback] = useState(false);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isFormValid =
    fullName.trim().length > 0 && isEmailValid && message.trim().length > 0;

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${fullName.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${fullName.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isFormValid || submitState === 'sending') {
      setTouched({ fullName: true, email: true, message: true });
      return;
    }

    setSubmitState('sending');
    setErrorDetail('');
    setNeedsMailtoFallback(false);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        configured?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitState('error');
        setNeedsMailtoFallback(data.configured === false || response.status >= 500);
        setErrorDetail(
          data.error ||
            'Could not deliver the message through the mail server right now.'
        );
        return;
      }

      setSubmitState('sent');
      setFullName('');
      setEmail('');
      setMessage('');
      setTouched({ fullName: false, email: false, message: false });
    } catch {
      setSubmitState('error');
      setNeedsMailtoFallback(true);
      setErrorDetail(
        'Network error while reaching the mail server. You can send directly via your email app below.'
      );
    }
  };

  return (
    <article className="vcard-article">
      <header>
        <h2 className="vcard-h2 vcard-article-title">
          <ScrambleText text="Contact" />
        </h2>
      </header>

      <section className="vcard-mapbox">
        <figure>
          <iframe
            title="Visakhapatnam, Andhra Pradesh, India map"
            src="https://www.google.com/maps?q=Visakhapatnam,+Andhra+Pradesh,+India&output=embed"
            width={400}
            height={300}
            loading="lazy"
          />
        </figure>
      </section>

      <section className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="vcard-h3 vcard-script-heading mb-1">
            <ScrambleText text="Connect" />
          </h3>
          <p className="text-[14px] font-light text-[var(--light-gray-70)]">
            GitHub · LinkedIn · Instagram · WhatsApp
          </p>
        </div>
        <SocialButtons />
      </section>

      <section className="vcard-contact-form">
        <h3 className="vcard-h3 vcard-form-title">
          <ScrambleText text="Contact Form" />
        </h3>

        {submitState === 'sent' ? (
          <div className="vcard-content-card cursor-default !pt-6" role="status">
            <h4 className="vcard-h4 mb-2 text-[var(--orange-yellow-crayola)]">
              Message Sent
            </h4>
            <p className="text-[14px] text-[var(--light-gray)] mb-5 leading-relaxed">
              Your message has been delivered to{' '}
              <span className="text-[var(--white-2)]">{PROFILE.email}</span>.
              Thank you for reaching out!
            </p>
            <button
              type="button"
              className="vcard-form-btn"
              onClick={() => setSubmitState('idle')}
            >
              <span>Send Another Message</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="vcard-input-wrapper">
              <input
                type="text"
                name="fullname"
                className={`vcard-form-input ${touched.fullName ? 'touched' : ''}`}
                placeholder="Full name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, fullName: true }))}
                aria-label="Full name"
              />

              <input
                type="email"
                name="email"
                className={`vcard-form-input ${touched.email ? 'touched' : ''}`}
                placeholder="Email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                aria-label="Email address"
              />
            </div>

            <textarea
              name="message"
              className={`vcard-form-input ${touched.message ? 'touched' : ''}`}
              placeholder="Your Message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, message: true }))}
              aria-label="Your Message"
            />

            {submitState === 'error' && (
              <div
                className="mb-6 rounded-[14px] border border-[var(--bittersweet-shimmer)] bg-[var(--eerie-black-1)] p-4 text-[13px] text-[var(--light-gray)] space-y-3"
                role="alert"
              >
                <p>{errorDetail}</p>
                {needsMailtoFallback && (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 text-[var(--orange-yellow-crayola)] hover:underline underline-offset-2 font-medium"
                  >
                    <MailOutlineIcon className="text-[16px]" />
                    <span>Open pre-filled email to {PROFILE.email}</span>
                  </a>
                )}
              </div>
            )}

            <button
              className="vcard-form-btn"
              type="submit"
              disabled={!isFormValid || submitState === 'sending'}
            >
              <PaperPlaneIcon />
              <span>
                {submitState === 'sending' ? 'Sending...' : 'Send Message'}
              </span>
            </button>
          </form>
        )}
      </section>
    </article>
  );
};
