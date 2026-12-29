import ScrollReveal from '../components/ScrollReveal.jsx';
import SplitHeading from '../components/SplitHeading.jsx';
import { APPROACH_POINTS } from '../data/content.js';

export default function Approach() {
  return (
    <section className="section section--graphite">
      <div className="container approach">
        <div>
          <ScrollReveal><p className="file-label">File 02 · Approach</p></ScrollReveal>
          <SplitHeading tone="graphite" className="heading--approach" first="Built on interviews." second="Proven in court." />
          <ScrollReveal delay={200}>
            <p className="approach__text">Investigator Ferland has led and overseen complex criminal investigations with a strong focus on interview strategy, conducting hundreds of interviews with witnesses and subjects. As a former state and federal prosecutor, he knows what evidence holds up before a grand jury, a trial jury and opposing counsel.</p>
          </ScrollReveal>
        </div>
        <div className="approach__points">
          {APPROACH_POINTS.map((p, i) => (
            <ScrollReveal key={p} delay={120 * i}>
              <div className="approach__card"><p>0{i + 1}</p><p>{p}</p></div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
