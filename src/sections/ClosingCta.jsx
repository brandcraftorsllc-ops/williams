import { Backdrop } from '../components/Picture.jsx';
import Button from '../components/Button.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SplitHeading from '../components/SplitHeading.jsx';
import { LICENSE, PHONE, PHONE_HREF } from '../data/site.js';

export default function ClosingCta() {
  return (
    <section className="closing">
      <Backdrop name="skyline-blue-hour" alt="Southern California skyline at blue hour" />
      <div className="shade standards__tint" />
      <div className="container">
        <SplitHeading className="heading--closing" first="Discuss your matter" second="confidentially." />
        <ScrollReveal delay={200}><p className="closing__lead">Reviewed personally by William J. Ferland. Serving most of Southern California.</p></ScrollReveal>
        <ScrollReveal delay={280}>
          <div className="btn-row btn-row--center">
            <Button to="/#contact">Start a Confidential Inquiry</Button>
            <Button href={PHONE_HREF} variant="light">Call {PHONE}</Button>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={340}><p className="closing__note">CA PI License No. {LICENSE} · Submitting an inquiry does not create a client relationship.</p></ScrollReveal>
      </div>
    </section>
  );
}
