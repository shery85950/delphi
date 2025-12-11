import React from 'react';
import Hero from './components/Hero';
import AnalogySection from './components/AnalogySection';
import InteractiveDemo from './components/InteractiveDemo/DemoLogic';
import FeaturesSection from './components/FeaturesSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0505] text-slate-200">
      {/* Navigation Bar (Overlay) */}
      <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-[#0a0505]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-white">
            <div className="w-8 h-8 bg-gradient-to-br from-[#f24455] to-[#660f24] rounded-lg flex items-center justify-center text-xs shadow-lg shadow-rose-900/20">D</div>
            Delphi
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-white transition-colors">How it Works</a>
            <a href="#" className="hover:text-white transition-colors">Features</a>
            <a href="#" className="hover:text-white transition-colors">FAQ</a>
          </div>
          <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-full transition-colors border border-white/5 hover:border-[#f24455]/30">
            Connect Wallet
          </button>
        </div>
      </nav>

      <main>
        <Hero />
        <AnalogySection />
        <InteractiveDemo />
        <FeaturesSection />
        <FaqSection />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;