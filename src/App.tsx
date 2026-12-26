import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import SiteShell from './components/SiteShell';
import Hero from './components/Hero';
import Showcase from './components/Showcase';
import SiteKinds from './components/SiteKinds';
import LightySection from './components/LightySection';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Faq from './components/Faq';
import Contact from './components/Contact';
import './i18n';

/**
 * The home page itself. LT-579: drawn to HTML at build time by
 * entry-server.tsx (no router there: nothing in the page reads one), then
 * taken over in the browser by main.tsx.
 */
export function Home() {
  // LT-263: an address like lightor.app/#lighty (the /sites page links here)
  // lands on its section. The browser looks for the section while the page
  // is still loading, before React has drawn it, and then gives up.
  React.useEffect(() => {
    // A malformed escape (lightor.app/#%E0, #50%) makes decodeURIComponent
    // throw, and with no error boundary above App that blanked the whole page
    // (LT-315). Such a hash names no section anyway: just stay at the top.
    let id: string;
    try {
      id = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return;
    }
    if (!id) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <SiteShell openingStart>
      <Hero />
      <Showcase />
      <SiteKinds />
      <LightySection />
      <Features />
      <HowItWorks />
      <Faq />
      <Contact />
    </SiteShell>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );
}

export default App;
