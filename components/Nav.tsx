'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import styles from './Nav.module.css';
import { BookCall } from './marketing';

const ABOUT_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Meet the team', href: '/team' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
];

export function LogoMark() {
  return (
    <svg className={styles.logoMark} viewBox="0 0 500 500" aria-hidden="true">
      <circle cx="250" cy="250" r="181" fill="#f3f3ef" stroke="#090909" strokeWidth="8" />
      <text x="250" y="273" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="61" fontWeight="400" letterSpacing="-3" fill="#090909">Solomon</text>
      <path d="M112 281 H388" fill="none" stroke="#090909" strokeWidth="5" />
      <text x="250" y="299" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" letterSpacing="7" fill="#090909">MEDIA GROUP</text>
    </svg>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    setAboutOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (aboutRef.current && !aboutRef.current.contains(event.target as Node)) setAboutOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAboutOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('click', onClickOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClickOutside);
      document.removeEventListener('keydown', onKey);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const openAbout = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setAboutOpen(true);
  };
  const closeAboutDelayed = () => {
    closeTimer.current = setTimeout(() => setAboutOpen(false), 180);
  };
  const closeMobile = () => setMobileOpen(false);

  const isCurrent = (href: string) => {
    if (href === '/services') return pathname === '/services' || pathname.startsWith('/services/lead-generation');
    if (href === '/about') return pathname === '/about';
    return pathname === href || pathname.startsWith(`${href}/`);
  };
  const aboutActive = ['/about', '/team', '/careers', '/contact'].some((href) => pathname === href || pathname.startsWith(`${href}/`));

  return (
    <>
      <header className={styles.nav}>
        <div className={styles.inner}>
          <Link href="/" className={styles.brand} onClick={closeMobile} aria-label="Solomon Media Group home">
            <LogoMark />
            <span className={styles.wordmark}>Solomon</span>
          </Link>

          <nav className={styles.links} aria-label="Primary">
            <div
              className={styles.item}
              ref={aboutRef}
              onMouseEnter={openAbout}
              onMouseLeave={closeAboutDelayed}
              onFocus={openAbout}
              onBlur={(event) => {
                if (!aboutRef.current?.contains(event.relatedTarget as Node)) setAboutOpen(false);
              }}
            >
              <Link href="/about" className={`${styles.link} ${aboutActive ? styles.active : ''}`} aria-haspopup="true" aria-expanded={aboutOpen} aria-current={pathname === '/about' ? 'page' : undefined}>
                About <ChevronDown size={14} className={`${styles.chevron} ${aboutOpen ? styles.chevronOpen : ''}`} aria-hidden="true" />
              </Link>
              <div className={`${styles.dropdown} ${aboutOpen ? styles.dropdownOpen : ''}`} role="menu" aria-label="About">
                {ABOUT_LINKS.map((link) => (
                  <Link key={link.href} href={link.href} role="menuitem" className={`${styles.dropdownLink} ${isCurrent(link.href) ? styles.dropdownActive : ''}`} aria-current={isCurrent(link.href) ? 'page' : undefined} onClick={() => setAboutOpen(false)}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/services/sarah" className={`${styles.link} ${isCurrent('/services/sarah') ? styles.active : ''}`} aria-current={isCurrent('/services/sarah') ? 'page' : undefined}>Sarah</Link>
            <Link href="/services" className={`${styles.link} ${isCurrent('/services') ? styles.active : ''}`} aria-current={pathname === '/services' ? 'page' : undefined}>Services</Link>
            <Link href="/how-it-works" className={`${styles.link} ${isCurrent('/how-it-works') ? styles.active : ''}`} aria-current={isCurrent('/how-it-works') ? 'page' : undefined}>How it works</Link>
          </nav>

          <div className={styles.right}>
            <BookCall className={styles.cta} />
            <button type="button" className={styles.menuBtn} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} aria-controls="mobile-menu" onClick={() => setMobileOpen((open) => !open)}>
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`${styles.sheet} ${mobileOpen ? styles.sheetOpen : ''}`} hidden={!mobileOpen}>
        <Link href="/services/sarah" aria-current={isCurrent('/services/sarah') ? 'page' : undefined} onClick={closeMobile}>Sarah</Link>
        <Link href="/services" aria-current={pathname === '/services' ? 'page' : undefined} onClick={closeMobile}>Services</Link>
        <Link href="/how-it-works" aria-current={isCurrent('/how-it-works') ? 'page' : undefined} onClick={closeMobile}>How it works</Link>
        <Link href="/about" aria-current={pathname === '/about' ? 'page' : undefined} onClick={closeMobile}>About</Link>
        <div className={styles.sheetSub}>
          {ABOUT_LINKS.filter((link) => link.href !== '/about').map((link) => (
            <Link key={link.href} href={link.href} aria-current={isCurrent(link.href) ? 'page' : undefined} onClick={closeMobile}>{link.label}</Link>
          ))}
          <Link href="/client-login" aria-current={isCurrent('/client-login') ? 'page' : undefined} onClick={closeMobile}>Client login</Link>
        </div>
        <BookCall className={styles.sheetCta} />
      </div>
    </>
  );
}
