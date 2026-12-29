import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { EMAIL, LICENSE, NAV, PHONE, PHONE_HREF } from '../data/site.js';
import { cx } from './cx.js';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';
import MobileMenu from './MobileMenu.jsx';

function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar__inner">
        <p className="topbar__license">California Private Investigator · License No. {LICENSE}</p>
        <p className="topbar__area">Serving Southern California</p>
        <div className="topbar__contact">
          <a href={PHONE_HREF} className="topbar__phone">{PHONE}</a>
          <a href={`mailto:${EMAIL}`} className="topbar__email">{EMAIL}</a>
          <a href={PHONE_HREF} aria-label={`Call ${PHONE}`} className="topbar__call"><Icon name="phone" size={14} /></a>
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="header">
      <TopBar />
      <div className={cx('navbar', (scrolled || open) && 'navbar--solid')}>
        <div className={cx('navbar__inner', scrolled && !open && 'navbar__inner--compact')}>
          <Link to="/" className="logo" aria-label="William J. Ferland Investigations, home"><Logo /></Link>
          <nav className="navbar__links" aria-label="Main">
            {NAV.map(({ label, to }) => (
              <Link key={to} to={to} aria-current={pathname === to ? 'page' : undefined}>
                {label}
                <span className="navbar__underline" />
              </Link>
            ))}
          </nav>
          <div className="navbar__actions">
            <a href={PHONE_HREF} className="navbar__phone">{PHONE}</a>
            <Link to="/#contact" className="navbar__cta">Confidential Inquiry</Link>
          </div>
          <div className="navbar__mobile">
            <a href={PHONE_HREF} aria-label={`Call ${PHONE}`} className="icon-button"><Icon name="phone" /></a>
            <button type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" className="icon-button">
              <Icon name={open ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </div>
      </div>
      {open && <MobileMenu pathname={pathname} onNavigate={() => setOpen(false)} />}
    </header>
  );
}
