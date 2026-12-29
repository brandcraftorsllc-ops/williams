import { Link } from 'react-router-dom';
import { Backdrop } from '../components/Picture.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SplitHeading from '../components/SplitHeading.jsx';
import { cx } from '../components/cx.js';
import { CLIENTS } from '../data/content.js';

/** `standalone`: used under a page hero that already shows the heading. */
export default function Clients({ standalone = false }) {
  const Title = standalone ? 'h2' : 'h3';
  return (
    <section id={standalone ? undefined : 'who-we-serve'} aria-label={standalone ? 'Clients' : undefined} className={cx('section clients', standalone && 'section--headless')}>
      <Backdrop name="courthouse-columns" className="clients__image" />
      <div className="shade clients__gradient" />
      <div className="container">
        {!standalone && (
          <>
            <ScrollReveal><p className="file-label file-label--dark">File 02 · Clients</p></ScrollReveal>
            <SplitHeading tone="bone" className="heading--820" first="Built for the people who need" second="answers they can use." />
          </>
        )}
        <div className="clients__grid">
          {CLIENTS.map((c, i) => (
            <ScrollReveal key={c.n} delay={80 * i} className="fill">
              <div className="client-card">
                <span className="client-card__number">{c.n}</span>
                <Title className="client-card__title">{c.title}</Title>
                <p>{c.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal delay={200}>
          <Link to="/#contact" className="clients__link">Not sure if your matter fits? Ask confidentially <span aria-hidden="true">→</span></Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
