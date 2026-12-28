import Link from 'next/link';

import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: 'Terms of Service',
  description: 'Terms of Service for Solomon Media Group. Effective September 15, 2025.',
  path: '/terms',
});

export default function TermsOfService() {
  return (
    <main className="page legal-page">
      <div className="shell legal-shell">
        <span className="eyebrow">LEGAL</span>
        <h1>Terms of Service</h1>
        <p className="lead">Effective Date: September 15, 2025</p>

        <article className="legal-copy">
          <p>By accessing or using this website or any services provided by Solomon Media Group, you agree to be bound by these Terms.</p>

          <p><strong>Services</strong>: We provide digital marketing and lead-generation services. Specific terms, deliverables, and pricing are outlined in separate client agreements.</p>

          <p><strong>No Guarantee of Results</strong>: We make no guarantee regarding the number of leads, revenue, or outcomes. Results vary based on factors outside our control, including market conditions and client actions.</p>

          <p><strong>Client Obligations</strong>: Clients are responsible for providing accurate information, approvals, and funding for advertising spend.</p>

          <p><strong>Payment</strong>: Service fees are due as specified in client agreements. Late payments may result in suspension of services and accrual of interest.</p>

          <p><strong>Intellectual Property</strong>: Proprietary processes, methods, and content created by Solomon Media Group remain our property unless otherwise stated in writing. Client materials remain the property of the client.</p>

          <p><strong>Limitation of Liability</strong>: To the fullest extent permitted by law, liability is limited to the amount paid for services within the three months preceding any claim. We are not liable for consequential, incidental, or indirect damages.</p>

          <p><strong>Termination</strong>: Services may be terminated in accordance with the provisions of individual client agreements.</p>

          <p><strong>Governing Law</strong>: These Terms are governed by the laws of the State of Kansas.</p>

          <h2>Disclaimer</h2>
          <p>All content provided on this website is for informational purposes only. Past performance does not guarantee future results.</p>
          <p>Lead pre-qualification is conducted in accordance with standards provided by the client; however, final business outcomes are solely the responsibility of the client.</p>
          <p>Nothing on this website constitutes legal, financial, or tax advice.</p>

          <h2>Contact Information</h2>
          <p>Solomon Media Group<br />Wichita, Kansas<br />Email: <a href="mailto:info@solomedia.group">info@solomedia.group</a></p>

          <p className="legal-related"><Link href="/privacy">Privacy Policy</Link></p>
        </article>
      </div>
    </main>
  );
}
