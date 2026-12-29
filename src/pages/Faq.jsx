import ScrollReveal from '../components/ScrollReveal.jsx';
import PageHero from '../sections/PageHero.jsx';
import FaqList from '../sections/FaqList.jsx';
import IntakeCard from '../sections/IntakeCard.jsx';
import ClosingCta from '../sections/ClosingCta.jsx';

export default function Faq() {
  return (
    <>
      <PageHero
        crumb="FAQ"
        label="File 06 · Questions"
        first="Asked before."
        second="Answered plainly."
        lead="Inquiries are reviewed personally and kept confidential."
        image="rain-street"
      />
      <section aria-label="Questions" className="section section--ink section--headless">
        <div className="container faq-layout">
          <ScrollReveal className="faq-layout__card"><IntakeCard /></ScrollReveal>
          <FaqList />
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
