import Link from 'next/link';
import type { ReactNode } from 'react';
import { BOOK_URL } from '../lib/site';

export function CallExample() {
  return (
    <aside className="callcard" aria-label="Example of a routine call. This is not a customer quote.">
      <p className="callcard-kicker">Example call</p>
      <p className="callcard-title">A call while you are on a job</p>
      <ol>
        <li>
          <span>Caller</span>
          <p>Do you have anything tomorrow morning?</p>
        </li>
        <li>
          <span>Sarah</span>
          <p>I can book that. What name should I put down?</p>
        </li>
        <li>
          <span>Sarah</span>
          <p>You are set for 9:30. I will send a confirmation.</p>
        </li>
      </ol>
      <p className="callcard-foot">If the call is urgent, Sarah transfers it to a person.</p>
    </aside>
  );
}

export function BookCall({
  className = 'btn',
  children = 'Book a quick call',
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a className={className} href={BOOK_URL} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function CallActions({
  secondaryHref = '/get-started',
  secondaryLabel = 'Get started',
}: {
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="actions">
      <BookCall />
      <Link className="btn secondary" href={secondaryHref}>
        {secondaryLabel}
      </Link>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="page-hero">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {lead ? <p className="lead">{lead}</p> : null}
      {children}
    </header>
  );
}

export function RuleList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="rule-list">
      {items.map((item, index) => (
        <li key={item.title}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function FinalBand({
  title = 'See whether Sarah fits the way your phones work.',
  body = 'Book a 15-minute discovery call. Pricing depends on your call volume, and we will give you a quote on the call. Prefer to write it down first? The get-started form takes a few minutes.',
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="final-band">
      <div className="shell final-band-grid">
        <div>
          <p className="eyebrow light-eyebrow">Next step</p>
          <h2>{title}</h2>
        </div>
        <div>
          <p>{body}</p>
          <CallActions />
        </div>
      </div>
    </section>
  );
}
