import Button from '../components/Button.jsx';
import Icon from '../components/Icon.jsx';
import Picture from '../components/Picture.jsx';
import Redacted from '../components/Redacted.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import { cx } from '../components/cx.js';

export default function PracticeArea({ area, reverse }) {
  return (
    <section id={area.id} className={cx('area', reverse && 'area--reverse')}>
      <div className="container area__grid">
        <ScrollReveal className="area__media">
          <Picture name={area.image} alt={area.alt} className="area__image" sizes="(min-width: 1024px) 660px, 100vw" />
        </ScrollReveal>
        <div>
          <ScrollReveal><span className="file-tag">{area.file}</span></ScrollReveal>
          <h2 className="heading heading--area"><Redacted>{area.title}</Redacted></h2>
          <ScrollReveal delay={120}><p className="area__intro">{area.intro}</p></ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="mono-label area__label">What we do</p>
            <ul className="area__list">
              {area.bullets.map((b) => <li key={b}><Icon name="check" className="check" /><span>{b}</span></li>)}
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={260}><p className="area__who"><span>Who it's for · </span>{area.who}</p></ScrollReveal>
          <ScrollReveal delay={320}>
            <Button to="/#contact" variant="manila" className="area__cta">Discuss This Type of Case <span aria-hidden="true">→</span></Button>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
