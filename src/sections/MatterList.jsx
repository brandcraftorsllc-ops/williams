import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SplitHeading from '../components/SplitHeading.jsx';
import { AREAS } from '../data/investigations.js';

/** Which investigations suit which clients; every line comes from the Investigations page. */
export default function MatterList() {
  return (
    <section className="section section--ink">
      <div className="container">
        <ScrollReveal><p className="file-label">File 01 · What we investigate</p></ScrollReveal>
        <SplitHeading className="heading--760" first="Every case. Every circumstance." second="The same uncompromising standards." />
        <ul className="matters">
          {AREAS.map((a, i) => (
            <li key={a.id}>
              <ScrollReveal delay={60 * i}>
                <Link to={`/investigations#${a.id}`} className="matter">
                  <h3>{a.title}</h3>
                  <p><span className="mono-label">Who it's for</span>{a.who}</p>
                  <span className="matter__more">View details <span aria-hidden="true">→</span></span>
                </Link>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
