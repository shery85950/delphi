import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToDemo = () => {
    const el = document.getElementById('demo-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 w-full h-full bg-[#0a0505]">
        {/* New warm gradient blobs */}
        <div className="absolute top-0 -left-4 w-96 h-96 bg-[#f24455] rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-[#660f24] rounded-full mix-blend-screen filter blur-[100px] opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#9f1239] rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob animation-delay-4000"></div>
        
        {/* Grain Overlay - toned down for cleaner look */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#f24455]/30 bg-[#f24455]/10 text-[#ff8fa3] text-sm mb-8 animate-fade-in-up shadow-[0_0_15px_rgba(242,68,85,0.2)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f24455] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f24455]"></span>
          </span>
          The Human Side of AI Evaluation
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 drop-shadow-sm leading-tight">
          <span className="text-white">Delphi: Where </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f24455] to-[#ffb3ba]">Belief Meets</span><br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f24455] via-[#e11d48] to-[#660f24]">Intelligence</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
          A marketplace powered by collective intuition. Invest in the AI models you trust, watch them grow, and earn when your predictions prove true.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <button 
            onClick={scrollToDemo}
            className="group relative px-8 py-4 bg-gradient-to-r from-[#f24455] to-[#c70f2e] text-white rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(242,68,85,0.4)] transition-all duration-300 hover:scale-105"
          >
            Start Predicting
            <ArrowDown className="inline-block ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </button>
          
          <button className="px-8 py-4 rounded-full font-semibold text-lg text-white border border-white/10 hover:bg-white/5 transition-colors backdrop-blur-sm hover:border-[#f24455]/40">
            Read Our Vision
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;