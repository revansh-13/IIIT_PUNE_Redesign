import { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CounterSection from './components/CounterSection';
import FeatureCards from './components/FeatureCards';
import NoticeBoard from './components/NoticeBoard';
import CampusLifeSection from './components/CampusLifeSection';
import Footer from './components/Footer';

function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    // Lenis Smooth Scroll Initialization
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      direction: 'vertical',
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    lenisRef.current = lenis;

    return () => lenis.destroy();
  }, []);

  return (
    <main>
      <div className="grid-overlay" />
      <Navbar />
      <Hero />
      <CounterSection />
      <FeatureCards title="Academic Programs" type="programs" />
      <NoticeBoard />
      <FeatureCards title="Innovation & Research" type="research" />
      <CampusLifeSection />
      <Footer />
    </main>
  );
}

export default App;
