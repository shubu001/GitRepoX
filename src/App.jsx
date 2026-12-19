import { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Analyzer from './components/Analyzer';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import About from './components/About';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import { scrollToId } from './lib/scroll';

export default function App() {
  // The analyzer reacts to requests from the navbar, hero and closing CTA.
  const [request, setRequest] = useState(null);

  const analyze = useCallback((url) => {
    setRequest({ type: 'analyze', url, id: Date.now() });
    scrollToId('analyzer');
  }, []);

  const focusAnalyzer = useCallback(() => {
    setRequest({ type: 'focus', id: Date.now() });
    scrollToId('analyzer');
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink text-white">
      <div aria-hidden="true" className="noise pointer-events-none fixed inset-0 z-[60]" />
      <Navbar onGetStarted={focusAnalyzer} />
      <main>
        <Hero onAnalyze={analyze} />
        <Analyzer request={request} />
        <Features />
        <HowItWorks />
        <About />
        <FinalCTA onStart={focusAnalyzer} />
      </main>
      <Footer />
    </div>
  );
}
