import { useId, useState } from 'react';
import Icon from '../components/Icon.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import { cx } from '../components/cx.js';
import { FAQS } from '../data/content.js';

/** Accordion: one answer open at a time, the first open by default. */
export default function FaqList() {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <div className="faq-list">
      {FAQS.map(({ q, a }, i) => (
        <ScrollReveal key={q} delay={60 * i}>
          <div className="faq-item">
            <button type="button" id={`${id}q${i}`} aria-expanded={open === i} aria-controls={`${id}a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
              <span>{q}</span>
              <Icon name="plus" className="faq-item__icon" />
            </button>
            <div id={`${id}a${i}`} role="region" aria-labelledby={`${id}q${i}`} className={cx('faq-item__answer', open === i && 'is-open')}>
              <div><p>{a}</p></div>
            </div>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
