'use client';
import { useState, useRef } from 'react';
import Link from 'next/link';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';

// ── hCaptcha site key ─────────────────────────────────────────────────────────
// Replace with your actual site key from https://dashboard.hcaptcha.com
// Set NEXT_PUBLIC_HCAPTCHA_SITE_KEY in your .env.local to activate
const HCAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY ?? '';

const contactReasons = [
  'Product Enquiry',
  'Custom / OEM Engineering',
  'Technical Support',
  'Partnership / Distribution',
  'Application-Specific Solution',
  'General Enquiry',
];

const contactDetails = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: 'Email',
    value: 'sales@aimpeak.com',
    href: 'mailto:sales@aimpeak.com',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.28h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6 6l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>
      </svg>
    ),
    label: 'Phone',
    value: '+1 (617) 555-0193',
    href: 'tel:+16175550193',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Headquarters',
    value: 'Cambridge, MA · Munich · Singapore',
    href: undefined,
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    label: 'Response Time',
    value: 'Within 1 business day',
    href: undefined,
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [botDetected, setBotDetected] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', org: '', reason: '', message: '',
  });

  // ── Honeypot field (hidden from humans, bots fill it automatically) ──────────
  const [honeypot, setHoneypot] = useState('');

  // ── Submission timestamp (bots submit instantly, humans take time) ───────────
  const formLoadTime = useRef(Date.now());

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Layer 1: Honeypot check — if filled, silently reject
    if (honeypot.length > 0) {
      setBotDetected(true);
      setSubmitted(true); // show success to not tip off bot
      return;
    }

    // Layer 2: Timing check — reject if submitted in under 2 seconds
    const elapsed = Date.now() - formLoadTime.current;
    if (elapsed < 2000) {
      setBotDetected(true);
      setSubmitted(true);
      return;
    }

    // Layer 3: Basic email format validation beyond browser default
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(form.email)) return;

    // ── TODO: Wire to your email service ──────────────────────────────────────
    // Option A — Formspree (no backend needed, free tier available):
    //   1. Sign up at formspree.io
    //   2. Replace YOUR_FORM_ID below
    //   const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ ...form, _gotcha: honeypot }),
    //   });
    //
    // Option B — Your own API route (/app/api/contact/route.ts):
    //   const res = await fetch('/api/contact', {
    //     method: 'POST',
    //     body: JSON.stringify(form),
    //   });
    //
    // Option C — hCaptcha: add NEXT_PUBLIC_HCAPTCHA_SITE_KEY to .env.local
    //   and the widget will appear automatically above the submit button.
    // ─────────────────────────────────────────────────────────────────────────

    setSubmitted(true);
  }

  return (
    <>
      <Nav />

      {/* Hero */}
      <div className="page-hero contact-hero">
        <div className="page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link><span className="bc-sep">›</span><span>Contact Us</span>
          </div>
          <h1 className="page-title">Let's Build What's Next</h1>
          <p className="page-sub">
            Whether you need high‑performance instrumentation or a custom engineered subsystem,
            our team is ready to collaborate.
          </p>
        </div>
      </div>

      <main className="page-main">
        <div className="page-inner">
          <div className="contact-layout">

            {/* ── LEFT: info + contact details ── */}
            <div className="contact-info-col">
              <p className="contact-intro">
                Contact us to explore partnerships, technical requirements, or
                application-specific solutions. Our applications engineers typically
                respond within one business day.
              </p>

              <div className="contact-details">
                {contactDetails.map((d) => (
                  <div key={d.label} className="cd-card">
                    <div className="cd-icon">{d.icon}</div>
                    <div>
                      <div className="cd-label">{d.label}</div>
                      {d.href ? (
                        <a href={d.href} className="cd-value cd-link">{d.value}</a>
                      ) : (
                        <div className="cd-value">{d.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact-quick">
                <div className="cq-label">Explore further</div>
                <Link href="/products" className="cq-link">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  Browse our laser product line
                </Link>
                <Link href="/applications" className="cq-link">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  View application areas
                </Link>
                <Link href="/about" className="cq-link">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  Learn about our team
                </Link>
              </div>
            </div>

            {/* ── RIGHT: form ── */}
            <div className="contact-form-col">
              {submitted ? (
                <div className="contact-success">
                  <div className="cs-icon">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <h3 className="cs-title">Message received</h3>
                  <p className="cs-body">
                    Thank you for reaching out. An applications engineer will contact you
                    within 1 business day.
                  </p>
                  <button className="cs-reset" onClick={() => {
                    setSubmitted(false);
                    setBotDetected(false);
                    setForm({ firstName:'', lastName:'', email:'', org:'', reason:'', message:'' });
                    formLoadTime.current = Date.now();
                  }}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>

                  {/* ── Honeypot — visually hidden, never filled by real users ── */}
                  <div aria-hidden="true" style={{
                    position: 'absolute', left: '-9999px', top: '-9999px',
                    width: 0, height: 0, overflow: 'hidden', opacity: 0,
                    pointerEvents: 'none', tabIndex: -1,
                  } as React.CSSProperties}>
                    <label htmlFor="cf-website">Website</label>
                    <input
                      id="cf-website"
                      type="text"
                      name="website"
                      value={honeypot}
                      onChange={e => setHoneypot(e.target.value)}
                      autoComplete="off"
                      tabIndex={-1}
                    />
                  </div>

                  <div className="cf-row">
                    <div className="cf-field">
                      <label htmlFor="cf-fn">First Name *</label>
                      <input id="cf-fn" type="text" placeholder="Ada" required
                        value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} />
                    </div>
                    <div className="cf-field">
                      <label htmlFor="cf-ln">Last Name *</label>
                      <input id="cf-ln" type="text" placeholder="Lovelace" required
                        value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} />
                    </div>
                  </div>
                  <div className="cf-field">
                    <label htmlFor="cf-em">Work Email *</label>
                    <input id="cf-em" type="email" placeholder="ada@institution.edu" required
                      value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                  </div>
                  <div className="cf-field">
                    <label htmlFor="cf-org">Organisation *</label>
                    <input id="cf-org" type="text" placeholder="University, company, or lab name" required
                      value={form.org} onChange={e => setForm({...form, org: e.target.value})} />
                  </div>
                  <div className="cf-field">
                    <label htmlFor="cf-reason">Reason for Contact</label>
                    <select id="cf-reason" value={form.reason}
                      onChange={e => setForm({...form, reason: e.target.value})}>
                      <option value="">Select a topic…</option>
                      {contactReasons.map(r => <option key={r}>{r}</option>)}
                    </select>
                  </div>
                  <div className="cf-field">
                    <label htmlFor="cf-msg">Message *</label>
                    <textarea id="cf-msg" rows={5} required
                      placeholder="Describe your requirements, application, or question…"
                      value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
                  </div>

                  {/* ── hCaptcha widget — activates when site key is set ─────── */}
                  {HCAPTCHA_SITE_KEY && (
                    <div className="cf-captcha">
                      <div
                        className="h-captcha"
                        data-sitekey={HCAPTCHA_SITE_KEY}
                        data-theme="light"
                      />
                      <script src="https://js.hcaptcha.com/1/api.js" async defer />
                    </div>
                  )}

                  {/* Bot protection notice */}
                  <div className="cf-protection">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    This form is protected against automated submissions.
                  </div>

                  <p className="cf-note">
                    By submitting this form you agree to our privacy policy. We do not share
                    your information with third parties.
                  </p>
                  <button type="submit" className="cf-submit">Send Message →</button>
                </form>
              )}
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
