import { Backdrop } from '../components/Picture.jsx';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import Button from '../components/Button.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SplitHeading from '../components/SplitHeading.jsx';
import { PHONE, PHONE_HREF } from '../data/site.js';

/** Inner-page hero. `children` renders below the buttons. */
export default function PageHero({ crumb, label, first, second, lead, image, alt = '', children }) {
  return (
    <section id="top" className="page-hero">
      <Backdrop name={image} alt={alt} priority />
      <div className="shade page-hero__tint" />
      <div className="shade page-hero__gradient" />
      <div className="container">
        <Breadcrumbs current={crumb} />
        <ScrollReveal onLoad><p className="file-label page-hero__label">{label}</p></ScrollReveal>
        <SplitHeading as="h1" onLoad className="heading--hero" first={first} second={second} delay={180} />
        <ScrollReveal onLoad delay={240}><p className="page-hero__lead">{lead}</p></ScrollReveal>
        <ScrollReveal onLoad delay={320}>
          <div className="btn-row">
            <Button to="/#contact">Request a Confidential Consultation</Button>
            <Button href={PHONE_HREF} variant="light">Call {PHONE}</Button>
          </div>
        </ScrollReveal>
        {children}
      </div>
    </section>
  );
}
