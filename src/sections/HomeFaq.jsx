import ScrollReveal from '../components/ScrollReveal.jsx';
import SplitHeading from '../components/SplitHeading.jsx';
import FaqList from './FaqList.jsx';

export default function HomeFaq() {
  return (
    <section id="faq" className="section section--ink">
      <div className="container faq-layout">
        <div>
          <ScrollReveal><p className="file-label">File 06 · Questions</p></ScrollReveal>
          <SplitHeading className="heading--faq" first="Asked before." second="Answered plainly." />
        </div>
        <FaqList />
      </div>
    </section>
  );
}
