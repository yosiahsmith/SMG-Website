import type { Metadata } from 'next';
import Link from 'next/link';
import { CallActions, CallExample, FinalBand, PageHero, RuleList } from '../../../components/marketing';

export const metadata: Metadata = {
  title: 'Sarah, AI receptionist',
  description: 'Sarah answers inbound calls, books appointments, confirms them, and transfers urgent conversations for local businesses. Book a 15-minute discovery call.',
  openGraph: {
    title: 'Sarah, an AI receptionist',
    description: 'Sarah answers inbound calls, books appointments, and routes urgent conversations. Pricing depends on call volume. Book a 15-minute discovery call.',
    url: 'https://solomedia.group/services/sarah',
  },
  alternates: { canonical: 'https://solomedia.group/services/sarah' },
};

const does = [
  { title: 'Answers', text: 'Gives callers a professional first response without making your team pick up every routine call.' },
  { title: 'Books', text: 'Connects the conversation to an appointment when that is the right next step.' },
  { title: 'Confirms', text: 'Follows a booking with a confirmation so the appointment is less likely to be forgotten.' },
  { title: 'Transfers', text: 'Routes the call when a person needs to step in, instead of leaving the caller in a loop.' },
];

const faqs = [
  { q: 'Is there a public price?', a: 'No. Pricing depends on your call volume. Book a quick call and we will give you a quote.' },
  { q: 'Can she use our hours and services?', a: 'Yes. Sarah is set up around your business information, services, hours, policies, and how you want booking to work.' },
  { q: 'What if we also need more calls coming in?', a: 'Lead acquisition is a separate monthly retainer. We can talk about that on the same discovery call.' },
];

export default function Sarah() {
  return (
    <main className="page">
      <div className="shell">
        <div className="hero-grid">
          <PageHero
            eyebrow="Sarah · AI receptionist"
            title={<>Never let a ringing phone <em>become a missed job.</em></>}
            lead="Sarah answers inbound calls, handles routine questions, books appointments, sends confirmations, and transfers the conversations that need a person."
          >
            <CallActions secondaryLabel="Get started" />
          </PageHero>
          <CallExample />
        </div>

        <section className="section" aria-labelledby="sarah-does">
          <div className="section-head">
            <div>
              <p className="eyebrow">What Sarah does</p>
              <h2 id="sarah-does">Built around your desk, not a generic script.</h2>
            </div>
            <p>We tailor her to your services, hours, policies, and the calls you want a person to take.</p>
          </div>
          <RuleList items={does} />
        </section>

        <section className="section" id="pricing" aria-labelledby="sarah-price">
          <div className="price-panel">
            <div>
              <p className="eyebrow">Pricing</p>
              <h2 id="sarah-price">Pricing depends on your call volume.</h2>
              <p>Book a quick call and we will give you a quote.</p>
            </div>
            <div className="aside">
              <strong>A short discovery call is where we talk through pricing for your business.</strong>
              <CallActions />
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="sarah-faq">
          <div className="section-head">
            <h2 id="sarah-faq">A few practical questions</h2>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <p style={{ marginTop: 28 }}>
            <Link className="text-link" href="/services">Back to services</Link>
          </p>
        </section>
      </div>
      <FinalBand title="Put Sarah on the phones you cannot cover." />
    </main>
  );
}
