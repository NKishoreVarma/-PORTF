import React, { useState, useRef } from 'react';
import { PORTFOLIO } from '../data/portfolioData';
import MagneticButton from '../components/MagneticButton';

export default function Contact() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error' | 'info'
  const [feedback, setFeedback] = useState('');
  const formRef = useRef(null);

  const formspreeRaw = (import.meta.env.VITE_FORMSPREE_ID || '').trim();
  const web3formsKey = (import.meta.env.VITE_WEB3FORMS_KEY || '').trim();
  const hasExternalFormEndpoint = Boolean(formspreeRaw || web3formsKey);

  const validateField = (field, val) => {
    const trimmed = val.trim();
    if (field === 'name' && !trimmed) return 'Please enter your name.';
    if (field === 'email') {
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Please enter a valid email address.';
      }
    }
    if (field === 'message' && !trimmed) return 'Please enter a short message about your inquiry.';
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      const nextErr = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const msg = validateField(name, value);
    if (msg) {
      setErrors((prev) => ({ ...prev, [name]: msg }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const formData = new FormData(e.currentTarget);
    if (formData.get('website')) {
      setStatus('success');
      setFeedback('Thank you for your message.');
      return;
    }

    const validationErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    };

    const firstInvalidKey = Object.keys(validationErrors).find((k) => validationErrors[k]);
    if (firstInvalidKey) {
      setErrors(validationErrors);
      const targetEl = formRef.current?.querySelector(`[name="${firstInvalidKey}"]`);
      targetEl?.focus();
      return;
    }

    if (!hasExternalFormEndpoint) {
      setStatus('info');
      setFeedback(
        'Direct form submission is not yet connected to a Formspree or Web3Forms key (see .env.example). Please connect via LinkedIn or GitHub listed alongside this form.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      if (web3formsKey) {
        const body = new FormData();
        body.append('access_key', web3formsKey);
        body.append('subject', `Portfolio inquiry from ${values.name}`);
        body.append('from_name', `${PORTFOLIO.profile.name} Portfolio`);
        Object.entries(values).forEach(([k, v]) => body.append(k, v));

        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Unable to deliver message right now.');
        }
      } else {
        const endpoint = formspreeRaw.startsWith('http')
          ? formspreeRaw
          : `https://formspree.io/f/${formspreeRaw}`;
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(values),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || 'Unable to deliver message right now.');
        }
      }

      setStatus('success');
      setFeedback('Thank you — your message has been sent.');
      setValues({ name: '', email: '', company: '', service: '', message: '' });
      setErrors({});
    } catch (err) {
      setStatus('error');
      setFeedback(err.message || 'Unable to send message. Please reach out on LinkedIn or GitHub.');
    }
  };

  return (
    <div className="theme-dark">
      <header className="section theme-dark contact-header">
        <div className="container medium">
          <div className="contact-top-row">
            <div>
              <span className="eyebrow">Contact</span>
              <h1>Let&apos;s build something together</h1>
            </div>
            <div className="profile-avatar" style={{ width: '5.5rem', height: '5.5rem' }}>
              <img src={PORTFOLIO.profile.avatarImage} alt={PORTFOLIO.profile.name} />
            </div>
          </div>

          <div className="contact-grid">
            <form
              ref={formRef}
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact inquiry form"
            >
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this blank</label>
                <input id="contact-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="form-col">
                <span className="form-step-num">01</span>
                <label className="form-label" htmlFor="form-name">
                  What&apos;s your name? *
                </label>
                <input
                  className="form-field"
                  id="form-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                  required
                />
                {errors.name && (
                  <p id="err-name" className="form-error-text">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-col">
                <span className="form-step-num">02</span>
                <label className="form-label" htmlFor="form-email">
                  What&apos;s your email? *
                </label>
                <input
                  className="form-field"
                  id="form-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  autoCapitalize="none"
                  placeholder="you@company.com"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                  required
                />
                {errors.email && (
                  <p id="err-email" className="form-error-text">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="form-col">
                <span className="form-step-num">03</span>
                <label className="form-label" htmlFor="form-company">
                  Organization or team
                </label>
                <input
                  className="form-field"
                  id="form-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Company / Organization"
                  value={values.company}
                  onChange={handleChange}
                />
              </div>

              <div className="form-col">
                <span className="form-step-num">04</span>
                <label className="form-label" htmlFor="form-service">
                  What are we building?
                </label>
                <input
                  className="form-field"
                  id="form-service"
                  name="service"
                  type="text"
                  placeholder="AI System, RAG Pipeline, Full-Stack App, Backend API..."
                  value={values.service}
                  onChange={handleChange}
                />
              </div>

              <div className="form-col">
                <span className="form-step-num">05</span>
                <label className="form-label" htmlFor="form-message">
                  Your message *
                </label>
                <textarea
                  className="form-field"
                  id="form-message"
                  name="message"
                  rows={5}
                  placeholder="Share context, timeline, or engineering goals..."
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                  required
                />
                {errors.message && (
                  <p id="err-message" className="form-error-text">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="contact-submit-row">
                <MagneticButton
                  variant="round"
                  themeDark
                  type="submit"
                  disabled={status === 'submitting'}
                  strength={65}
                  strengthText={35}
                >
                  {status === 'submitting' ? 'Sending...' : 'Send it!'}
                </MagneticButton>
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`contact-feedback is-${status}`}
                >
                  {feedback}
                </div>
              )}
            </form>

            <aside className="contact-sidebar" aria-label="Direct contact details">
              <div className="contact-sidebar-block">
                <span className="eyebrow">Profile</span>
                <ul>
                  <li><p>{PORTFOLIO.profile.name}</p></li>
                  <li><p>{PORTFOLIO.profile.locationShort}</p></li>
                  <li>
                    <MagneticButton
                      variant="link-external"
                      themeDark
                      href={PORTFOLIO.profile.domain}
                      external
                    >
                      {PORTFOLIO.profile.domainLabel}
                    </MagneticButton>
                  </li>
                </ul>
              </div>

              {PORTFOLIO.profile.email && (
                <div className="contact-sidebar-block">
                  <span className="eyebrow">Email</span>
                  <ul>
                    <li>
                      <MagneticButton
                        variant="link-external"
                        themeDark
                        href={`mailto:${PORTFOLIO.profile.email}`}
                      >
                        {PORTFOLIO.profile.email}
                      </MagneticButton>
                    </li>
                  </ul>
                </div>
              )}

              <div className="contact-sidebar-block">
                <span className="eyebrow">Socials</span>
                <ul>
                  {PORTFOLIO.socials.map((social) => (
                    <li key={social.label}>
                      <MagneticButton
                        variant="link-external"
                        themeDark
                        href={social.href}
                        external
                      >
                        {social.label}
                      </MagneticButton>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </header>

      <footer className="section theme-dark" style={{ paddingBlock: '2rem' }}>
        <div className="container medium">
          <div className="bottom-footer" style={{ paddingTop: '1.5rem' }}>
            <div className="bottom-footer-meta">
              <div>
                <h5>Version</h5>
                <p>{PORTFOLIO.profile.edition}</p>
              </div>
              <div>
                <h5>Local Time</h5>
                <p>
                  <span id="local-time-span">--:-- {PORTFOLIO.profile.timeZoneLabel}</span>
                </p>
              </div>
            </div>
            <div className="bottom-footer-socials">
              <h5>Socials</h5>
              <ul>
                {PORTFOLIO.socials.map((social) => (
                  <li key={social.label}>
                    <MagneticButton variant="link-external" themeDark href={social.href} external>
                      {social.label}
                    </MagneticButton>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
