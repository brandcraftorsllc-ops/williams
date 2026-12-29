import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Picture from '../components/Picture.jsx';
import Redacted from '../components/Redacted.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SplitHeading from '../components/SplitHeading.jsx';
import { cx } from '../components/cx.js';
import { ABOUT_POINTS } from '../data/content.js';

/** `standalone`: used on /about, where the hero above already carries the name and role. */
export default function Investigator({ standalone = false }) {
  return (
    <section id={standalone ? undefined : 'about'} className={cx('section section--ink', standalone && 'section--follows-ink')}>
      <div className="container investigator">
        <ScrollReveal>
          <div className="investigator__photo">
            <div aria-hidden="true" className="investigator__frame" />
            <Picture name="investigator-portrait" alt="Portrait placeholder of William J. Ferland" className="investigator__image" sizes="(min-width: 1024px) 560px, 100vw" />
            <span className="investigator__badge">Client photo coming</span>
          </div>
        </ScrollReveal>
        <div>
          <ScrollReveal><p className="file-label">File 03 · The investigator</p></ScrollReveal>
          {standalone ? (
            <SplitHeading className="heading--name" first="Former Federal & State Prosecutor." second="Proven Leader in Criminal Justice." />
          ) : (
            <>
              <h2 className="heading heading--name"><Redacted>William J. Ferland</Redacted></h2>
              <ScrollReveal delay={140}><p className="investigator__role">Private Investigator · California</p></ScrollReveal>
              <ScrollReveal delay={170}><p className="investigator__summary">Experienced Investigative Professional | Former Federal &amp; State Prosecutor | Proven Leader in Criminal Justice</p></ScrollReveal>
            </>
          )}
          <ScrollReveal delay={200}>
            <p className="investigator__bio">A career built in the state and federal criminal justice systems, now working independently for attorneys, corporations and high-net-worth individuals.</p>
          </ScrollReveal>
          <ScrollReveal delay={280}>
            <ul className="investigator__points">
              {ABOUT_POINTS.map((p) => <li key={p}>{standalone ? <span>{p}</span> : <Link to="/about">{p}</Link>}</li>)}
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={340}><Button to="/#contact" variant="manila" className="investigator__cta">Speak with William</Button></ScrollReveal>
        </div>
      </div>
    </section>
  );
}
