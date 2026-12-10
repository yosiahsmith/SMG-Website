import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'That page is not on solomedia.group.',
};

export default function NotFound() {
  return (
    <main className="shell notfound">
      <div>
        <p className="eyebrow">404</p>
        <h1>Page not found.</h1>
        <p className="lead">That address is not on this site. The discovery call and the get-started form are both on the homepage.</p>
        <div className="actions">
          <Link className="btn" href="/">Back home</Link>
          <Link className="btn secondary" href="/get-started">Get started</Link>
        </div>
      </div>
    </main>
  );
}
