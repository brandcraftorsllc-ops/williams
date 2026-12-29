import Icon from '../components/Icon.jsx';
import { Backdrop } from '../components/Picture.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SplitHeading from '../components/SplitHeading.jsx';
import { STANDARDS } from '../data/content.js';

export default function Standards() {
  return (
    <section className="section section--ink section--backdrop">
      <Backdrop name="case-binders" className="standards__image" />
      <div className="shade standards__tint" />
      <div className="container">
        <ScrollReveal><p className="file-label">File 05 · How we work</p></ScrollReveal>
        <SplitHeading className="heading--760" first="The standard every case" second="is held to." />
        <ScrollReveal delay={200}>
          <div className="standards__panel">
            <ul>{STANDARDS.map((s) => <li key={s}><Icon name="check" className="check" /><span>{s}</span></li>)}</ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
