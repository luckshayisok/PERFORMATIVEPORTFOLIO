import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { mascot, navLinks, profile } from '../../data/site';
import { useSmoothScroll } from '../../lib/SmoothScroll';
import { ScrollTrigger, useGSAP } from '../../lib/gsap';
import { useMagnetic } from '../../lib/useMagnetic';
import { usePageTransition } from '../Transition/Transition';
import { Emoji } from '../Emoji/Emoji';
import { Art } from '../Art';
import { EmailMenu } from '../EmailMenu/EmailMenu';
import styles from './Header.module.css';

function StackedLabel({ label }: { label: string }) {
  return (
    <span className={styles.stack} aria-hidden="true">
      <span className={styles.stackInner}>
        <span className={styles.stackCopy}>{label}</span>
        <span className={styles.stackCopy}>{label}</span>
      </span>
    </span>
  );
}

export function Header({ reduced }: { reduced: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollTo, stop, start } = useSmoothScroll();
  const { go } = usePageTransition();
  const location = useLocation();
  const firstOverlayLink = useRef<HTMLAnchorElement>(null);
  const ctaRef = useMagnetic<HTMLButtonElement>(0.2, reduced);

  const onHome = location.pathname === '/';

  const topProbe = useRef<HTMLSpanElement>(null);

  /* Whether the page has scrolled comes from a 1px probe parked in the
     document rather than from a scroll listener. ScrollTrigger already owns
     the scroll position and shares Lenis' clock, so reading it off that keeps
     the header in step with every other scroll-driven thing on the page. */
  useGSAP(() => {
    const watch = (el: HTMLElement | null, set: (v: boolean) => void) => {
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        onEnter: () => set(true),
        onLeaveBack: () => set(false),
      });
    };
    watch(topProbe.current, setScrolled);
  }, []);

  // lock scroll + trap escape while the mobile overlay is open
  useEffect(() => {
    if (menuOpen) {
      stop();
      document.body.style.overflow = 'hidden';
      firstOverlayLink.current?.focus();
    } else {
      start();
      document.body.style.overflow = '';
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, stop, start]);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  const handleAnchor = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (!onHome) {
      go(`/${href}`);
      return;
    }
    // the open menu paused scrolling, and a paused Lenis ignores scrollTo
    start();
    const el = document.querySelector(href);
    if (el instanceof HTMLElement) scrollTo(el, -1);
  };

  const handleHome = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    if (onHome) {
      start();
      scrollTo(0);
      window.scrollTo(0, 0);
    } else {
      go('/');
    }
  };

  return (
    <>
      {/* scroll probe — see the note above */}
      <span ref={topProbe} className={styles.probeTop} aria-hidden="true" />

      <header
        className={`${styles.header} ${scrolled ? styles.isScrolled : ''}`}
        data-scrolled={scrolled}
      >
        <div className={`${styles.bar} shell`}>
          {/* the mark is decorative; the whole name lives in the sr-only span
              so the accessible name never disagrees with the visible text */}
          <a href="/" className={styles.logo} onClick={handleHome}>
            <span className="sr-only">{`${profile.name} — home`}</span>
            <Art src={mascot.logo} size={44} className={styles.logoFace}>
              <Emoji name="me" size={40} className={styles.logoFace} />
            </Art>
            <span className={styles.logoText} aria-hidden="true">
              lakshya
            </span>
          </a>

          <nav className={styles.nav} aria-label="Primary">
            <ul className={styles.navList}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={styles.navLink}
                    onClick={(e) => handleAnchor(e, link.href)}
                  >
                    <span className="sr-only">{link.label}</span>
                    <StackedLabel label={link.label} />
                  </a>
                </li>
              ))}
            </ul>

            <EmailMenu buttonRef={ctaRef} className={styles.cta} label="Let’s talk: email me" align="right">
              <StackedLabel label="Let’s talk" />
            </EmailMenu>
          </nav>

          <button
            type="button"
            className={styles.burger}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="sr-only">
              {menuOpen ? 'Close menu' : 'Open menu'}
            </span>
            <span aria-hidden="true">{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`${styles.overlay} ${menuOpen ? styles.overlayOpen : ''}`}
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile">
          <ul className={styles.overlayList}>
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <a
                  ref={i === 0 ? firstOverlayLink : undefined}
                  href={link.href}
                  className={styles.overlayLink}
                  onClick={(e) => handleAnchor(e, link.href)}
                >
                  <span className={styles.overlayIndex}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <EmailMenu className={styles.overlayMail} label={`Email ${profile.email}`}>
          {profile.email}
        </EmailMenu>
      </div>
    </>
  );
}
