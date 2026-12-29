import Button from '../components/Button.jsx';
import Redacted from '../components/Redacted.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import Investigator from '../sections/Investigator.jsx';
import Approach from '../sections/Approach.jsx';
import Credentials from '../sections/Credentials.jsx';
import Standards from '../sections/Standards.jsx';
import ClosingCta from '../sections/ClosingCta.jsx';

export default function About() {
  return (
    <>
      <section id="top" className="about-hero">
        <div className="container">
          <ScrollReveal onLoad><p className="file-label">File 03 · About</p></ScrollReveal>
          <h1 className="heading about-hero__title"><Redacted onLoad>William J. Ferland</Redacted></h1>
          <ScrollReveal onLoad delay={140}><p className="about-hero__role">Private Investigator · California</p></ScrollReveal>
          <ScrollReveal onLoad delay={200}><p className="about-hero__text">A full biography and background are being prepared and will be published here shortly.</p></ScrollReveal>
          <ScrollReveal onLoad delay={260}>
            <div className="btn-row about-hero__buttons">
              <Button to="/#contact">Request a Confidential Consultation</Button>
              <Button to="/investigations" variant="manila">View Investigations</Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
      <Investigator standalone />
      <Approach />
      <Credentials />
      <Standards />
      <ClosingCta />
    </>
  );
}
