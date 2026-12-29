import { Backdrop } from '../components/Picture.jsx';
import Button from '../components/Button.jsx';
import Redacted from '../components/Redacted.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import IntakeCard from './IntakeCard.jsx';
import { PHONE, PHONE_HREF } from '../data/site.js';

export default function HomeHero() {
  return (
    <section id="top" className="home-hero">
      <Backdrop name="rain-street" alt="Night view through a rain-streaked windshield onto a quiet Southern California street" priority />
      <div className="shade home-hero__tint" />
      <div className="shade home-hero__gradient" />
      <div className="home-hero__inner">
        <div className="home-hero__copy">
          <ScrollReveal onLoad><p className="file-label">Private Investigations · Southern California</p></ScrollReveal>
          <h1 className="home-hero__title">
            <Redacted onLoad>Investigative Excellence.</Redacted>
            <Redacted onLoad delay={140}>Real-World Experience.</Redacted>
            <Redacted onLoad className="heading__accent" delay={280}>Proven Results.</Redacted>
          </h1>
          <ScrollReveal onLoad delay={260}>
            <p className="home-hero__lead">Fraud, theft, due diligence, missing person and criminal defense investigations for attorneys, corporations and private clients across Southern California.</p>
          </ScrollReveal>
          <ScrollReveal onLoad delay={340}>
            <div className="btn-row">
              <Button to="/#contact">Request a Confidential Consultation</Button>
              <Button href={PHONE_HREF} variant="light">Call {PHONE}</Button>
            </div>
          </ScrollReveal>
          <ScrollReveal onLoad delay={420}><p className="home-hero__note">Confidential first contact · Lawful methods · Written reports</p></ScrollReveal>
        </div>
        <ScrollReveal delay={520} className="home-hero__card"><IntakeCard /></ScrollReveal>
      </div>
    </section>
  );
}
