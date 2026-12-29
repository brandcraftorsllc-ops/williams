import { Backdrop } from '../components/Picture.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SplitHeading from '../components/SplitHeading.jsx';
import { EMAIL, LICENSE, PHONE, PHONE_HREF } from '../data/site.js';
import ContactForm from './ContactForm.jsx';

export default function Contact() {
  return (
    <section id="contact" className="section section--ink section--backdrop">
      <Backdrop name="skyline-blue-hour" className="contact__image" />
      <div className="shade contact__tint" />
      <div className="container contact">
        <div>
          <ScrollReveal><p className="file-label">File 07 · Contact</p></ScrollReveal>
          <SplitHeading className="heading--contact" first="Start a confidential" second="inquiry." />
          <ScrollReveal delay={200}><p className="contact__lead">Reviewed personally. You'll hear back by phone or email.</p></ScrollReveal>
          <ScrollReveal delay={280}>
            <div className="contact__details">
              <a href={PHONE_HREF} className="contact__phone">{PHONE}</a>
              <p className="contact__license">CA PI License No. {LICENSE}</p>
              <a href={`mailto:${EMAIL}`} className="contact__email">{EMAIL}</a>
              <p className="contact__area">Serving most of Southern California</p>
            </div>
          </ScrollReveal>
        </div>
        <ScrollReveal delay={160}>
          <ContactForm />
          <p className="contact__disclaimer">Submitting this form does not create a client relationship. Please share only a general summary. Do not send documents or sensitive personal details until we speak.</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
