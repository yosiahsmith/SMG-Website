'use client';

import { FormEvent, useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="page contact-page">
      <div className="shell">
        <span className="eyebrow">Contact</span>
        <h1>Have a question?<br /><em>Book the call or write.</em></h1>
        <p className="lead">The fastest way to talk is a 15-minute discovery call. If you would rather write, send a message and we will get back to you.</p>

        <section className="contact-layout">
          <div className="contact-copy">
            <span className="eyebrow">Prefer to talk</span>
            <h2>Book a quick call.</h2>
            <p>Fifteen minutes. We will ask how your phones work and quote you based on call volume.</p>
            <a className="btn" href="https://calendly.com/solomedia-group/new-meeting-1" target="_blank" rel="noopener noreferrer">Book a quick call<span className="sr-only"> (opens in a new tab)</span></a>
            <p><a href="mailto:info@solomedia.group" className="contact-email">info@solomedia.group</a></p>
          </div>

          <div className="card contact-form-card">
            {submitted ? (
              <div className="contact-success">
                <span className="eyebrow">MESSAGE RECEIVED</span>
                <h2>Thanks for reaching out.</h2>
                <p>Your message has been submitted. We'll get back to you as soon as we can.</p>
                <a href="mailto:info@solomedia.group">info@solomedia.group</a>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <label>
                  <span>Name</span>
                  <input name="name" type="text" autoComplete="name" placeholder="Your name" required />
                </label>
                <label>
                  <span>Email</span>
                  <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                </label>
                <label>
                  <span>Comment</span>
                  <textarea name="comment" placeholder="How can we help?" rows={7} required />
                </label>
                <button type="submit" className="btn">Send Message <span>→</span></button>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
