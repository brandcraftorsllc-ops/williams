import { Link } from 'react-router-dom';
import { AREAS } from '../data/investigations.js';
import { EMAIL, LICENSE_LINE, MEMBERSHIP_LINE, PHONE, PHONE_HREF } from '../data/site.js';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__columns">
          <div className="footer__brand">
            <Logo as="p" />
            <p className="footer__about">Private investigations for attorneys, corporations and private clients across Southern California.</p>
          </div>
          <div>
            <p className="footer__title">Investigations</p>
            <ul className="footer__list">
              {AREAS.map((a) => <li key={a.id}><Link to={`/investigations#${a.id}`}>{a.title}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="footer__title">Contact</p>
            <ul className="footer__list footer__list--contact">
              <li><a href={PHONE_HREF}>{PHONE}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="break-all">{EMAIL}</a></li>
              <li>By appointment</li>
            </ul>
            <p className="footer__note footer__note--first">{LICENSE_LINE}</p>
            <p className="footer__note">{MEMBERSHIP_LINE}</p>
          </div>
        </div>
        <div className="footer__bottom">
          <p>© William J. Ferland Investigations</p>
          <div>
            <Link to="/#top">Privacy Policy</Link>
            <p>This website is for general information and is not legal advice.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
