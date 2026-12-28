'use client';

import Link from 'next/link';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import { LogoMark, Nav } from './Nav';
import TalkToSarahWidget from './talk-to-sarah/TalkToSarahWidget';

const ChessEgg = dynamic(() => import('./chess/ChessEgg'), { ssr: false });

export { Nav };

const socials = [
  { name: 'Facebook', href: 'https://www.facebook.com/SolomonMediaGroupLLC', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 8h3V4h-3c-.7 0-1 .3-1 1v2h3v4h-3v4h-4v-4H6v-4h3V9c0-3 1.7-5 5-5Z" /></svg> },
  { name: 'X', href: 'https://x.com/solomedia_group', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 4h4.1l3.2 4.5L16.2 4H19l-5.4 6.1L19.5 20h-4.1l-3.8-5.2L6.9 20H4l5.7-6.5L5 4Z" /></svg> },
  { name: 'TikTok', href: 'https://www.tiktok.com/@solomedia.group', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15 4h3c.3 1.8 1.4 3.1 3 3.7v3.1c-1.2 0-2.3-.4-3.3-1v5.1c0 3.4-2.2 5.4-5.3 5.4-3 0-5.2-1.9-5.2-4.8 0-3.1 2.4-5 5.8-4.7v3c-1.8-.2-2.7.5-2.7 1.7 0 1 .8 1.7 1.9 1.7 1.2 0 1.8-.8 1.8-2.4V4Z" /></svg> },
  { name: 'YouTube', href: 'https://www.youtube.com/@SolomonMediaGroup', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 7.2c-.2-1.1-1-1.9-2.1-2.1C17.2 4.8 15.5 4.7 12 4.7s-5.2.1-6.9.4C4 5.3 3.2 6.1 3 7.2c-.3 1.5-.4 3.1-.4 4.8s.1 3.3.4 4.8c.2 1.1 1 1.9 2.1 2.1 1.7.3 3.4.4 6.9.4s5.2-.1 6.9-.4c1.1-.2 1.9-1 2.1-2.1.3-1.5.4-3.1.4-4.8s-.1-3.3-.4-4.8Z" /><path fill="currentColor" d="m10 8.5 6 3.5-6 3.5v-7Z" /></svg> },
  { name: 'Instagram', href: 'https://www.instagram.com/solomon_media_group', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><rect fill="none" stroke="currentColor" strokeWidth="2" x="4" y="4" width="16" height="16" rx="4" /><circle fill="none" stroke="currentColor" strokeWidth="2" cx="12" cy="12" r="3.5" /><circle fill="currentColor" cx="17.2" cy="6.8" r="1" /></svg> },
];

export function Footer() {
  const [chess, setChess] = useState(false);
  return (
    <footer className="footer">
      <div className="shell footgrid">
        <div className="foot-brand">
          <Link href="/" aria-label="Solomon Media Group home"><LogoMark /><span>Solomon</span></Link>
          <p>Sarah answers the calls local businesses cannot afford to miss. Lead acquisition is available on a monthly retainer.</p>
        </div>
        <nav className="foot-links" aria-label="Company">
          <h2>Company</h2>
          <Link href="/about">About</Link>
          <Link href="/team">Team</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/client-login">Client login</Link>
        </nav>
        <nav className="foot-links" aria-label="Services">
          <h2>Services</h2>
          <Link href="/services/sarah">Sarah</Link>
          <Link href="/services/lead-generation">Lead acquisition</Link>
          <Link href="/services">All services</Link>
          <Link href="/how-it-works">How it works</Link>
        </nav>
        <nav className="foot-links" aria-label="Start">
          <h2>Start</h2>
          <Link href="/get-started">Get started</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
      <div className="shell">
        <div className="socials" aria-label="Solomon Media Group social media">
          {socials.map((item) => (
            <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.name}>
              {item.icon}
            </a>
          ))}
        </div>
        {/* Easter egg: the letter c in “perseverance” opens the chess board. */}
        <p className="quote">
          “Success comes from curiosity,<br />
          concentration, perseveran<span onClick={() => setChess(true)} style={{ display: 'inline-block', cursor: 'default', padding: '8px 2px', margin: '-8px -2px' }}>c</span>e and self criticism.”
          <br />— Albert Einstein
        </p>
        <div className="copyright">
          <div>
            <span>© 2026 Solomon Media Group. All rights reserved.</span>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
          <span>solomedia.group</span>
        </div>
      </div>
      {chess ? <ChessEgg onClose={() => setChess(false)} /> : null}
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <div id="content">{children}</div>
      <Footer />
      <TalkToSarahWidget />
    </>
  );
}
