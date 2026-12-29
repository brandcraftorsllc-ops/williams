import { Route, Routes } from 'react-router-dom';
import { useScrollManager } from './hooks/useScrollManager.js';
import { useSeo } from './hooks/useSeo.js';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Investigations from './pages/Investigations.jsx';
import WhoWeServe from './pages/WhoWeServe.jsx';
import About from './pages/About.jsx';
import Process from './pages/Process.jsx';
import Faq from './pages/Faq.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  useScrollManager();
  useSeo();
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/investigations" element={<Investigations />} />
        <Route path="/who-we-serve" element={<WhoWeServe />} />
        <Route path="/about" element={<About />} />
        <Route path="/process" element={<Process />} />
        <Route path="/faq" element={<Faq />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
