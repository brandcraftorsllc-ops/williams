import { Link } from 'react-router-dom';
import Picture from '../components/Picture.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SplitHeading from '../components/SplitHeading.jsx';
import { cx } from '../components/cx.js';
import { CARDS, FEATURED_CARD } from '../data/investigations.js';

function Card({ file, title, body, image, hash, large }) {
  return (
    <Link to={`/investigations#${hash}`} className={cx('case-card', large && 'case-card--large')}>
      <div className="case-card__media">
        <Picture name={image} alt={title} className="case-card__image" sizes={large ? '(min-width: 1024px) 900px, 100vw' : '(min-width: 1024px) 580px, (min-width: 640px) 50vw, 100vw'} />
        <div className="shade case-card__gradient" />
        <span className="file-tag case-card__tag">{file}</span>
      </div>
      <div className="case-card__body">
        <h3>{title}</h3>
        <p>{body}</p>
        <span className="case-card__more">View details <span aria-hidden="true">→</span></span>
      </div>
    </Link>
  );
}

export default function InvestigationCards() {
  return (
    <section id="investigations" className="section section--ink">
      <div className="container">
        <ScrollReveal><p className="file-label">File 01 · What we investigate</p></ScrollReveal>
        <SplitHeading className="heading--760" first="Every case. Every circumstance." second="The same uncompromising standards." />
        <div className="case-grid">
          <ScrollReveal className="fill"><Card large {...FEATURED_CARD} /></ScrollReveal>
          <div className="case-grid__side">
            {CARDS.map((card, i) => <ScrollReveal key={card.file} delay={80 * (i + 1)} className="fill"><Card {...card} /></ScrollReveal>)}
          </div>
        </div>
      </div>
    </section>
  );
}
