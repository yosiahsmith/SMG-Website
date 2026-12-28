import type { Metadata } from 'next';
import Link from 'next/link';
import { FinalBand, PageHero } from '../../components/marketing';

import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Services',
  description: 'Solomon Media Group offers Sarah, an AI receptionist, and lead acquisition. Both are monthly retainers. Book a 15-minute discovery call for a quote.',
  path: '/services',
});

export default function Services() {
  return (
    <main className="page">
      <div className="shell">
        <PageHero
          eyebrow="Services"
          title={<>Two ways to stop leaving <em>work on the table.</em></>}
          lead="Sarah answers the calls you already get. Lead acquisition brings in more of the right ones. Both are monthly retainers, and neither has a public price."
        />
        <div className="card-grid">
          <Link className="offer-card offer-featured" href="/services/sarah">
            <div>
              <span className="kicker">01 · Sarah</span>
              <h2>Your front desk, when nobody can pick up.</h2>
              <p>An AI receptionist for inbound calls, routine questions, booking, confirmations, and transfers.</p>
            </div>
            <span className="go">Meet Sarah</span>
          </Link>
          <Link className="offer-card" href="/services/lead-generation">
            <div>
              <span className="kicker">02 · Lead acquisition</span>
              <h2>Qualified demand, from ad to booked job.</h2>
              <p>Paid campaigns, qualification, and booking as one offer, built around your market and your sales process.</p>
            </div>
            <span className="go">See lead acquisition</span>
          </Link>
        </div>
        <section className="section">
          <div className="split">
            <h2>Why only two?</h2>
            <p>Ads, qualification, booking, and answering are pieces of the same front door. We do not sell them as a long menu of disconnected services. If you are not sure which one you need, the discovery call is how we sort that out.</p>
          </div>
        </section>
      </div>
      <FinalBand title="Tell us which door is the problem." body="Book a 15-minute call. We will tell you whether you need Sarah, lead acquisition, or both — and quote it from your call volume and the work involved. There is no public price list." />
    </main>
  );
}
