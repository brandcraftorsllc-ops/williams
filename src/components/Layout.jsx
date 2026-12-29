import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import MobileActionBar from './MobileActionBar.jsx';

export default function Layout() {
  return (
    <div className="page">
      <Header />
      <main><Outlet /></main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}
