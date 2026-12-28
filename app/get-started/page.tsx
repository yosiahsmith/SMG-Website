import type { Metadata } from 'next';
import Link from 'next/link';
import GetStartedForm from './GetStartedForm';
import { BookCall, PageHero } from '../../components/marketing';

import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Get started',
  description: 'Tell Solomon Media Group about your business, or book a 15-minute discovery call. Pricing depends on call volume and is quoted on the call.',
  path: '/get-started',
});

export default function GetStarted() {
  return (
    <main className="page">
      <div className="shell">
        <PageHero
          eyebrow="Get started"
          title={<>Tell us about the business, <em>or book the call.</em></>}
          lead="The fastest path is a 15-minute discovery call. If you would rather write first, the form below is enough for us to see whether Sarah, lead acquisition, or both is the right conversation."
        >
          <div className="actions">
            <BookCall />
          </div>
          <p className="hero-note">Pricing depends on your call volume. We quote it on the call. Nothing on this form is a public price.</p>
        </PageHero>

        <section className="start-options" aria-label="What you might need">
          <div className="start-option">
            <span>01</span>
            <h2>Missing calls?</h2>
            <p>Sarah is the AI receptionist: inbound calls, routine questions, scheduling, confirmations, and transfers. <Link href="/services/sarah">See Sarah</Link>.</p>
          </div>
          <div className="start-option">
            <span>02</span>
            <h2>Need more of the right demand?</h2>
            <p>Lead acquisition is paid campaigns, qualification, and booking on a retainer. <Link href="/services/lead-generation">See lead acquisition</Link>.</p>
          </div>
        </section>

        <section className="start-form-section" aria-label="Get started form">
          <GetStartedForm />
        </section>
      </div>
    </main>
  );
}
