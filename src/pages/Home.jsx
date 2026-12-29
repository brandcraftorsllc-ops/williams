import HomeHero from '../sections/HomeHero.jsx';
import CredentialsBar from '../sections/CredentialsBar.jsx';
import InvestigationCards from '../sections/InvestigationCards.jsx';
import Clients from '../sections/Clients.jsx';
import Investigator from '../sections/Investigator.jsx';
import ProcessSteps from '../sections/ProcessSteps.jsx';
import Standards from '../sections/Standards.jsx';
import HomeFaq from '../sections/HomeFaq.jsx';
import Contact from '../sections/Contact.jsx';

export default function Home() {
  return (
    <>
      <HomeHero />
      <CredentialsBar />
      <InvestigationCards />
      <Clients />
      <Investigator />
      <ProcessSteps />
      <Standards />
      <HomeFaq />
      <Contact />
    </>
  );
}
