import PageHero from '../sections/PageHero.jsx';
import ProcessSteps from '../sections/ProcessSteps.jsx';
import Standards from '../sections/Standards.jsx';
import ClosingCta from '../sections/ClosingCta.jsx';

export default function Process() {
  return (
    <>
      <PageHero
        crumb="Process"
        label="File 04 · How it works"
        first="Three steps."
        second="No guesswork."
        lead="Scope, timeline and cost are always set out in writing before any work begins."
        image="fraud-desk"
      />
      <ProcessSteps standalone />
      <Standards />
      <ClosingCta />
    </>
  );
}
