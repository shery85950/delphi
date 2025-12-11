import React from 'react';
import { ShieldCheck, Eye, Zap, Globe2 } from 'lucide-react';

const features = [
  {
    icon: <Eye className="w-8 h-8 text-[#f24455]" />,
    title: "Transparent Evaluation",
    desc: "No hidden rankings. Market prices reflect the collective wisdom of thousands of testers, not just one centralized lab."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-[#660f24]" />,
    title: "Verifiable Results",
    desc: "Every benchmark test is cryptographically verified on-chain using Gensyn's verification protocols. Cheating is impossible."
  },
  {
    icon: <Zap className="w-8 h-8 text-amber-500" />,
    title: "Continuous Liquidity",
    desc: "Enter and exit positions instantly. The market never sleeps, and prices update in real-time as new models are released."
  },
  {
    icon: <Globe2 className="w-8 h-8 text-rose-400" />,
    title: "Open Participation",
    desc: "Anyone can participate. Whether you are an AI researcher or an enthusiast, you can stake on the future of intelligence."
  }
];

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#0a0505] relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1f050a] via-[#0a0505] to-[#0a0505]"></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Why Delphi Matters</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Traditional AI benchmarks are static and often biased. Delphi creates a dynamic, living ecosystem of evaluation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, idx) => (
            <div 
              key={idx}
              className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/[0.07] hover:border-[#f24455]/20 transition-all duration-300 group"
            >
              <div className="mb-6 p-4 rounded-xl bg-[#1a0508] w-fit group-hover:scale-110 transition-transform duration-300 border border-[#f24455]/10">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;