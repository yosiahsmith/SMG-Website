'use client';

import { FormEvent, useState } from 'react';
import { Honeypot } from './Honeypot';
import { submitLead } from '../lib/submit-lead';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSending(true);
    const data = new FormData(event.currentTarget);
    data.set('source', 'contact');
    const result = await submitLead(data);
    setSending(false);
    if (result.ok) setSubmitted(true);
    else setError(result.error);
  }

  if (submitted) {
    return (
      <div className="contact-success">
        <span className="eyebrow">MESSAGE RECEIVED</span>
        <h2>Thanks for reaching out.</h2>
        <p>Your message has been submitted. We'll get back to you as soon as we can.</p>
        <a href="mailto:info@solomedia.group">info@solomedia.group</a>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-grid">
        <label className="contact-field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" placeholder="Your name" required />
        </label>
        <label className="contact-field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </label>
      </div>

      <label className="contact-field">
        <span>Comment</span>
        <textarea name="comment" placeholder="How can we help?" rows={8} required />
      </label>

      <Honeypot />
      {error ? <p className="form-error" role="alert">{error}</p> : null}

      <div className="contact-form-footer">
        <p>Prefer email? <a href="mailto:info@solomedia.group">info@solomedia.group</a></p>
        <button type="submit" className="btn" disabled={sending}>{sending ? 'Sending…' : 'Send Message'} <span>→</span></button>
      </div>
    </form>
  );
}
