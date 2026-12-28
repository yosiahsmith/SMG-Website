import type { Metadata } from 'next';
import Link from 'next/link';
import { CallActions, FinalBand, PageHero, RuleList } from '../../../components/marketing';

import { pageMetadata } from '../../../lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Lead acquisition',
  description: 'Lead acquisition from Solomon Media Group connects paid campaigns, qualification, and booking. Monthly retainer. Book a 15-minute call for a quote.',
  path: '/services/lead-generation',
});

const pieces = [
  { title: 'Acquire', text: 'Put the offer in front of the right market with a campaign built around the economics of the business, including Meta ads when that is the right channel.' },
  { title: 'Capture', text: 'Give interested people a clear way to respond so demand is not left on the table.' },
  { title: 'Qualify', text: 'Separate real opportunities from noise so your team spends time on prospects that fit.' },
  { title: 'Book', text: 'Move a qualified person toward a call, an appointment, or a booked job.' },
];

export default function LeadAcquisition() {
  return (
    <main className="page">
      <div className="shell">
        <PageHero
          eyebrow="Lead acquisition"
          title={<>More than leads. <em>A path to booked work.</em></>}
          lead="Lead acquisition is the paid side of the front door: campaigns, qualification, and booking designed as one system, on a monthly retainer."
        >
          <CallActions secondaryLabel="Get started" />
        </PageHero>

        <section className="price-panel" aria-label="The offer">
          <div>
            <p className="eyebrow">The offer</p>
            <h2>Ad, then a qualified lead, then a booked opportunity.</h2>
            <p>We do not treat a form fill as the finish line. The value is what happens after someone raises a hand.</p>
          </div>
          <div className="aside">
            <strong>Pricing depends on the work. Book a quick call and we will give you a quote.</strong>
          </div>
        </section>

        <section className="section" aria-labelledby="stages">
          <div className="section-head">
            <div>
              <p className="eyebrow">End to end</p>
              <h2 id="stages">Every stage has a job.</h2>
            </div>
            <p>Acquisition, qualification, and booking stay connected so you can judge the work by opportunities, not by a busy dashboard.</p>
          </div>
          <RuleList items={pieces} />
        </section>

        <section className="section" aria-labelledby="around">
          <p className="eyebrow">What we build around</p>
          <h2 id="around" style={{ marginBottom: 20 }}>Your offer, your market, your capacity.</h2>
          <ul className="include-grid">
            <li><h3>Your offer</h3><p>What makes the right customer say yes?</p></li>
            <li><h3>Your market</h3><p>Who is actually worth acquiring?</p></li>
            <li><h3>Your economics</h3><p>What does a new customer mean for the business?</p></li>
            <li><h3>Your capacity</h3><p>What can your team realistically handle?</p></li>
          </ul>
          <p style={{ marginTop: 28 }}>
            <Link className="text-link" href="/services">Back to services</Link>
          </p>
        </section>
      </div>
      <FinalBand
        title="If the phones are quiet, start here."
        body="Book a 15-minute call. We will tell you whether lead acquisition, Sarah, or both is the right next step, and quote it from the work — not from a public price list."
      />
    </main>
  );
}
