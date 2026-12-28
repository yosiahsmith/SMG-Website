import Link from 'next/link';

import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description: 'Privacy Policy for Solomon Media Group. Effective September 15, 2025.',
  path: '/privacy',
});

export default function PrivacyPolicy() {
  return (
    <main className="page legal-page">
      <div className="shell legal-shell">
        <span className="eyebrow">LEGAL</span>
        <h1>Privacy Policy</h1>
        <p className="lead">Effective Date: September 15, 2025</p>

        <article className="legal-copy">
          <p>Solomon Media Group (“Company,” “we,” “our,” or “us”) is committed to protecting the privacy of visitors and clients. This Privacy Policy describes how we collect, use, and disclose personal information.</p>

          <p><strong>Information Collected</strong>: We collect information that you provide directly (such as name, email, phone number, and company details) and information collected automatically (including IP address, browser type, pages visited, and device identifiers). We also utilize cookies and third-party tracking technologies.</p>

          <p><strong>Use of Information</strong>: We use collected information to:</p>
          <ul>
            <li><p>Provide and manage our services.</p></li>
            <li><p>Respond to inquiries and communicate with users.</p></li>
            <li><p>Conduct analytics and improve our website and marketing.</p></li>
            <li><p>Comply with applicable laws and regulations.</p></li>
          </ul>

          <p><strong>Disclosure of Information</strong>: We do not sell personal information. We may share information with trusted service providers who perform services on our behalf, and we may disclose information if required by law or to protect our legal rights.</p>

          <p><strong>Data Security</strong>: We implement commercially reasonable technical and administrative safeguards to protect personal information. However, no method of transmission or storage is 100% secure.</p>

          <p><strong>Retention</strong>: Information is retained as long as necessary for the purposes described or as required by law.</p>

          <p><strong>Your Rights</strong>: Depending on jurisdiction, you may have rights to access, correct, or delete personal information. Requests may be submitted to <a href="mailto:info@solomedia.group">info@solomedia.group</a>.</p>

          <h2>Cookie Policy</h2>
          <p>We use cookies and similar tracking technologies to enable site functionality, monitor performance, and deliver targeted advertising. Cookies may be set by us or by third-party partners, including analytics and advertising providers.</p>
          <p>Users may control or disable cookies through their browser settings. Continued use of this website constitutes consent to the use of cookies as described in this policy.</p>

          <h2>Contact Information</h2>
          <p>Solomon Media Group<br />Wichita, Kansas<br />Email: <a href="mailto:info@solomedia.group">info@solomedia.group</a></p>

          <p className="legal-related"><Link href="/terms">Terms of Service</Link></p>
        </article>
      </div>
    </main>
  );
}
