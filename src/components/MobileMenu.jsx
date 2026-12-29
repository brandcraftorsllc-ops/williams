import { Link } from 'react-router-dom';
import { NAV } from '../data/site.js';

export default function MobileMenu({ pathname, onNavigate }) {
  return (
    <div className="mobile-menu" id="mobile-menu">
      <nav aria-label="Main">
        {NAV.map(({ label, to }) => (
          <Link key={to} to={to} onClick={onNavigate} aria-current={pathname === to ? 'page' : undefined}>{label}</Link>
        ))}
      </nav>
      <Link to="/#contact" onClick={onNavigate} className="mobile-menu__cta">Confidential Inquiry</Link>
    </div>
  );
}
