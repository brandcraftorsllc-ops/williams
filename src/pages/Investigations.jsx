import ScrollReveal from '../components/ScrollReveal.jsx';
import { AREAS } from '../data/investigations.js';
import PageHero from '../sections/PageHero.jsx';
import PracticeArea from '../sections/PracticeArea.jsx';
import Approach from '../sections/Approach.jsx';
import Credentials from '../sections/Credentials.jsx';
import ProcessSteps from '../sections/ProcessSteps.jsx';
import Standards from '../sections/Standards.jsx';
import ClosingCta from '../sections/ClosingCta.jsx';

export default function Investigations() {
  return (
    <>
      <PageHero
        crumb="Investigations"
        label="File 01 · Investigations"
        first="Every case. Every circumstance."
        second="The same uncompromising standards."
        lead="Independent, lawful and fully documented investigations led by a former federal and state prosecutor, for attorneys, corporations and private clients across Southern California."
        image="desk-lamp-binders"
        alt="A dark desk with case binders under a desk lamp"
      >
        <ScrollReveal onLoad delay={400}>
          <div className="chips">{AREAS.map((a) => <a key={a.id} href={`#${a.id}`}>{a.short}</a>)}</div>
        </ScrollReveal>
      </PageHero>
      {AREAS.map((area, i) => <PracticeArea key={area.id} area={area} reverse={i % 2 === 1} />)}
      <Approach />
      <Credentials />
      <ProcessSteps />
      <Standards />
      <ClosingCta />
    </>
  );
}
