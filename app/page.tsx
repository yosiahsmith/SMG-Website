import type { Metadata } from 'next';
import Link from 'next/link';
import { CallActions, CallExample, FinalBand, RuleList } from '../components/marketing';
import { HOME_DESCRIPTION } from '../lib/site';

export const metadata: Metadata = {
  title: 'AI receptionist for local businesses',
  description: HOME_DESCRIPTION,
  openGraph: {
    title: 'Sarah, an AI receptionist for local businesses',
    description: HOME_DESCRIPTION,
    url: 'https://solomedia.group',
    siteName: 'Solomon Media Group',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sarah, an AI receptionist for local businesses',
    description: HOME_DESCRIPTION,
  },
  alternates: { canonical: 'https://solomedia.group' },
};

const problems = [
  {
    title: 'On a job',
    text: 'The phone rings while you are with a customer or under a sink. By the time you call back, a lot of those people have already booked someone who picked up.',
  },
  {
    title: 'After hours',
    text: 'Callers do not always leave a voicemail. Plenty of them hang up and dial the next business that answers.',
  },
  {
    title: 'Already on a call',
    text: 'A second line rings while you are talking. That caller gets silence, and the work goes somewhere else.',
  },
];

const how = [
  { title: 'She picks up', text: 'Sarah answers with your business name and a clear greeting, including when your team is busy or closed.' },
  { title: 'She handles the routine', text: 'Hours, services, location, and the questions you hear every day, using the details you give us.' },
  { title: 'She books the next step', text: 'Qualified callers can be scheduled instead of left in a voicemail you might hear tomorrow.' },
  { title: 'A person steps in when it matters', text: 'Urgent or unusual calls are transferred. Sarah is not there to trap someone in a script.' },
];

const included = [
  { title: 'Inbound answering', text: 'A professional first response on the calls your team cannot take.' },
  { title: 'Your business, not a generic script', text: 'Services, hours, policies, and the way you want the desk to sound.' },
  { title: 'Booking and confirmations', text: 'Move a caller toward an appointment, then help them remember it.' },
  { title: 'Qualification', text: 'Collect the details your team needs before someone spends time on the conversation.' },
  { title: 'Transfers', text: 'Send urgent or important calls to a person instead of ending them in automation.' },
  { title: 'A monthly retainer', text: 'Sarah stays on the desk. Pricing depends on your call volume.' },
];

const industries = [
  { title: 'Home services', text: 'HVAC, plumbing, electrical, and other crews that cannot stop a job to answer.' },
  { title: 'Clinics and dental', text: 'Front desks that are already with a patient when the next call comes in.' },
  { title: 'Law offices', text: 'New matters that start with a phone call and should not hit a full voicemail.' },
  { title: 'Real estate', text: 'Inquiries that go cold if nobody answers while you are at a showing.' },
  { title: 'Salons and spas', text: 'Booking calls that pile up while you are with the client in the chair.' },
  { title: 'Auto shops', text: 'Service calls that arrive while the bay is full and the phone is in the office.' },
];

const steps = [
  { title: 'Book a quick call', text: 'Fifteen minutes. We learn how the phone works today and whether Sarah is a fit.' },
  { title: 'We learn the desk', text: 'Services, hours, what should be booked, and what should go to a person.' },
  { title: 'Sarah goes to work', text: 'She answers in the way we set up for your business, on a monthly retainer.' },
  { title: 'We stay with it', text: 'As call patterns change, you tell us what to adjust.' },
];

const faqs = [
  {
    q: 'What is Sarah?',
    a: 'Sarah is an AI receptionist from Solomon Media Group. She answers inbound calls for local businesses, handles routine questions, books appointments, and routes conversations that need a person.',
  },
  {
    q: 'Does she replace my staff?',
    a: 'No. She takes the calls your team cannot get to, so people can stay on the work and the conversations that actually need them.',
  },
  {
    q: 'What happens with an urgent call?',
    a: 'Sarah is set up to transfer calls that need a person. We decide those rules with you before she answers for your business.',
  },
  {
    q: 'How much does it cost?',
    a: 'Pricing depends on your call volume. There is no public price. Book a quick call and we will give you a quote.',
  },
  {
    q: 'How long is the discovery call?',
    a: 'Fifteen minutes. We use it to see whether Sarah, lead acquisition, or both make sense. It is not a package pitch.',
  },
  {
    q: 'Do you only answer phones?',
    a: 'No. Lead acquisition — paid campaigns, qualification, and booking — is a separate monthly retainer. You can start with Sarah, with acquisition, or ask us which one to do first.',
  },
  {
    q: 'Where are you based?',
    a: 'Solomon Media Group is in Wichita, Kansas. The discovery call is remote, and the work is for local businesses.',
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="shell hero-grid">
          <div>
            <p className="eyebrow">Sarah · AI receptionist</p>
            <h1>Missed calls are <em>lost jobs.</em></h1>
            <p className="hero-lead">
              Sarah answers the phone when your team cannot. She handles routine questions, books appointments, and routes anything urgent to a person — without adding another full-time employee.
            </p>
            <CallActions />
            <p className="hero-note">
              15 minutes. <a href="#pricing">Pricing depends on your call volume.</a>
            </p>
          </div>
          <CallExample />
        </div>
      </section>

      <section className="section" aria-labelledby="problem-title">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">The problem</p>
              <h2 id="problem-title">The call you miss is often the one that pays.</h2>
            </div>
            <p>Local businesses do not lose the lead in a spreadsheet. They lose it when the phone rings and nobody is free to pick up.</p>
          </div>
          <div className="problem-grid">
            {problems.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/*
        Social proof placeholder.
        Add a section here only with real, approved customer names, quotes, logos, or results.
        Do not invent testimonials, logos, stats, reviews, case studies, or guarantees.
      */}

      <section className="section" id="how" aria-labelledby="how-title">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">How Sarah works</p>
              <h2 id="how-title">A front desk that picks up, then knows what to do.</h2>
            </div>
            <p>She is built around your hours, your services, and the calls you want a person to take.</p>
          </div>
          <RuleList items={how} />
          <CallActions />
        </div>
      </section>

      <section className="section" id="included" aria-labelledby="included-title">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">What is included</p>
              <h2 id="included-title">The desk work, on a retainer.</h2>
            </div>
            <p>Sarah is the answering service. Lead acquisition is a separate offer if you also need more of the right calls to come in.</p>
          </div>
          <ul className="include-grid">
            {included.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="who" aria-labelledby="who-title">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Who it is for</p>
              <h2 id="who-title">If new work starts with a phone call.</h2>
            </div>
            <p>These are the kinds of local businesses Sarah is built for. They are not a client list.</p>
          </div>
          <ul className="industry-grid">
            {industries.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="process" aria-labelledby="process-title">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">The process</p>
              <h2 id="process-title">From a 15-minute call to a desk that answers.</h2>
            </div>
            <p>You do not buy a package off this page. We start by learning whether the phones are the actual problem.</p>
          </div>
          <RuleList items={steps} />
        </div>
      </section>

      <section className="section" id="pricing" aria-labelledby="pricing-title">
        <div className="shell">
          <div className="price-panel">
            <div>
              <p className="eyebrow">Pricing</p>
              <h2 id="pricing-title">Pricing depends on your call volume.</h2>
              <p>Book a quick call and we will give you a quote. The same is true for lead acquisition: there is no public rate card.</p>
            </div>
            <div className="aside">
              <strong>Fifteen minutes is enough to tell you what it would cost for your phones.</strong>
              <CallActions />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="also-title">
        <div className="shell split">
          <div>
            <p className="eyebrow">Also on retainer</p>
            <h2 id="also-title">Need the calls, not just the answering?</h2>
          </div>
          <div>
            <p>Lead acquisition is paid campaigns, qualification, and booking, built around your offer. It is a separate monthly retainer from Sarah. Some businesses need one. Some need both.</p>
            <div className="actions">
              <Link className="btn secondary" href="/services/lead-generation">See lead acquisition</Link>
              <Link className="text-link" href="/services">All services</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Questions</p>
              <h2 id="faq-title">Before you book.</h2>
            </div>
            <p>If yours is not here, bring it to the call. That is what the 15 minutes are for.</p>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalBand />
    </main>
  );
}
