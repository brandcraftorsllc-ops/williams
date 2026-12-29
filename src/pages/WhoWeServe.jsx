import PageHero from '../sections/PageHero.jsx';
import Clients from '../sections/Clients.jsx';
import MatterList from '../sections/MatterList.jsx';
import Credentials from '../sections/Credentials.jsx';
import ClosingCta from '../sections/ClosingCta.jsx';

export default function WhoWeServe() {
  return (
    <>
      <PageHero
        crumb="Who We Serve"
        label="File 02 · Clients"
        first="Built for the people who need"
        second="answers they can use."
        lead="Private investigations for attorneys, corporations and private clients across Southern California."
        image="city-boardroom"
      />
      <Clients standalone />
      <MatterList />
      <Credentials />
      <ClosingCta />
    </>
  );
}
