import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ScrollingTicker from './components/ScrollingTicker';
import ObjectivesSection from './components/ObjectivesSection';
import SponsorsSection from './components/SponsorsSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen font-sans bg-gray-50 text-gray-900 overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ScrollingTicker />
      <ObjectivesSection />
      <SponsorsSection />
      <Footer />
    </div>
  );
}

export default App;
