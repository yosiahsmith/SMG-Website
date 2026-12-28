import type { Metadata } from 'next';
import Link from 'next/link';
import { CallActions, FinalBand, PageHero, RuleList } from '../../components/marketing';

import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'How it works',
  description: 'How Solomon Media Group sets up Sarah, an AI receptionist, and how lead acquisition fits. Start with a 15-minute discovery call.',
  path: '/how-it-works',
});

const steps = [
  { title: 'Book a quick call', text: 'Fifteen minutes on how your phones work today, what a good new customer looks like, and where demand currently falls off.' },
  { title: 'We learn the desk', text: 'Services, hours, the questions you hear every day, what should be booked, and what should be transferred to a person.' },
  { title: 'Sarah goes to work', text: 'She answers in the way we set up for your business. You stay on a monthly retainer. Pricing depends on call volume.' },
  { title: 'We adjust it', text: 'As you hear what callers actually ask, you tell us what to change. The desk should get more useful, not stay frozen on day one.' },
];

export default function HowItWorks() {
  return (
    <main className="page">
      <div className="shell">
        <PageHero
          eyebrow="How it works"
          title={<>From a ringing phone to <em>a next step.</em></>}
          lead="Sarah is there so a call has somewhere to go: an answer, an appointment, or a person. The discovery call is how we find out if that is what you need."
        >
          <CallActions />
        </PageHero>

        <section aria-labelledby="steps-title">
          <div className="section-head">
            <div>
              <p className="eyebrow">Sarah</p>
              <h2 id="steps-title">Four steps. No package to decode.</h2>
            </div>
            <p>You will know after the call whether we should set her up, look at lead acquisition, or stop there.</p>
          </div>
          <RuleList items={steps} />
        </section>

        <section className="section">
          <div className="split">
            <div>
              <p className="eyebrow">Where ads fit</p>
              <h2>Answering helps the calls you already get.</h2>
              <p style={{ marginTop: 16 }}>Lead acquisition is the other retainer: paid campaigns, qualification, and booking. It is a separate offer. Some businesses need Sarah first. Some need more of the right people calling.</p>
              <p style={{ marginTop: 16 }}>
                <Link className="text-link" href="/services/sarah">Explore Sarah</Link>
              </p>
            </div>
            <div className="info-card">
              <p className="eyebrow">The loop</p>
              <h3>Answer. Qualify. Book. Adjust.</h3>
              <p>If we are running acquisition as well, the same idea extends one step earlier: put the offer in front of the right people, then make sure someone — Sarah or your team — takes the next step.</p>
            </div>
          </div>
        </section>
      </div>
      <FinalBand />
    </main>
  );
}
