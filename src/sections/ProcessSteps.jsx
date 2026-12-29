import SampleAgreement from '../components/SampleAgreement.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SplitHeading from '../components/SplitHeading.jsx';
import { cx } from '../components/cx.js';
import { STEPS } from '../data/content.js';
import { useInView } from '../hooks/useInView.js';

/** `standalone`: used under a page hero that already shows the heading. */
export default function ProcessSteps({ standalone = false }) {
  const [ref, seen] = useInView({ threshold: 0.3 });
  const Title = standalone ? 'h2' : 'h3';
  return (
    <section id={standalone ? undefined : 'process'} aria-label={standalone ? 'Steps' : undefined} className={cx('section section--graphite', standalone && 'section--headless')}>
      <div className="container">
        {!standalone && (
          <>
            <ScrollReveal><p className="file-label">File 04 · How it works</p></ScrollReveal>
            <SplitHeading tone="graphite" first="Three steps." second="No guesswork." />
          </>
        )}
        <div ref={ref} className="steps">
          <div className="steps__track" />
          <div className={cx('steps__progress', seen && 'is-drawn')} />
          <div className="steps__grid">
            {STEPS.map((s, i) => (
              <ScrollReveal key={s.n} delay={120 * i}>
                <div className="step">
                  <span className="step__number">{s.n}</span>
                  <Title className="step__title">{s.title}</Title>
                  <p>{s.body}</p>
                  {s.sample && <SampleAgreement />}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
