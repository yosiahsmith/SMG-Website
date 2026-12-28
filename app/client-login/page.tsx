import type { Metadata } from 'next';
import Link from 'next/link';

import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Client login',
  description: 'Client portal for Solomon Media Group. The portal is on client.solomedia.group.',
  path: '/client-login',
});

export default function ClientLoginPage() {
  return (
    <main className="page">
      <div className="shell center">
        <p className="eyebrow">Client portal</p>
        <h1>Client login</h1>
        <p className="lead">Existing clients can open the portal. If you are new here, book a discovery call instead of creating an account on this page.</p>
        <div className="actions">
          <a className="btn" href="https://client.solomedia.group">Open the client portal<span className="sr-only"> (opens in a new tab)</span></a>
          <Link className="btn secondary" href="/">Back home</Link>
        </div>
      </div>
    </main>
  );
}
