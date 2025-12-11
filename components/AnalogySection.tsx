import React from 'react';
import { ArrowRightLeft, Building2, Cpu, BarChart3, LineChart } from 'lucide-react';

const AnalogySection: React.FC = () => {
  return (
    <section className="py-20 bg-[#0a0505]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Like a Stock Market,<br />
            <span className="text-slate-500">But for AI Models</span>
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-center justify-center relative">
          
          {/* Traditional Market */}
          <div className="flex-1 w-full p-8 rounded-2xl bg-slate-900/30 border border-slate-800 hover:border-slate-600 transition-colors group">
            <div className="mb-6 p-4 rounded-full bg-slate-800 w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Building2 className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">Traditional Market</h3>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-3">
                <BarChart3 className="w-5 h-5 text-slate-600" />
                <span>You buy stocks of companies</span>
              </li>
              <li className="flex items-center gap-3">
                <LineChart className="w-5 h-5 text-slate-600" />
                <span>Price driven by quarterly earnings</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border border-slate-600 flex items-center justify-center text-xs">?</div>
                <span>Success is financial profit</span>
              </li>
            </ul>
          </div>

          {/* Connection Icon */}
          <div className="md:absolute md:left-1/2 md:-translate-x-1/2 md:top-1/2 md:-translate-y-1/2 z-10 bg-[#0a0505] p-4 rounded-full border-4 border-[#0a0505]">
            <ArrowRightLeft className="w-6 h-6 text-[#f24455]" />
          </div>

          {/* Delphi Market */}
          <div className="flex-1 w-full p-8 rounded-2xl bg-gradient-to-b from-[#660f24]/20 to-[#0a0505] border border-[#f24455]/30 hover:border-[#f24455]/60 transition-colors group">
            <div className="mb-6 p-4 rounded-full bg-[#f24455]/20 w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(242,68,85,0.2)]">
              <Cpu className="w-8 h-8 text-[#f24455]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">Delphi Market</h3>
            <ul className="space-y-4 text-slate-300">
              <li className="flex items-center gap-3">
                <BarChart3 className="w-5 h-5 text-[#f24455]" />
                <span>You buy stakes in AI Models</span>
              </li>
              <li className="flex items-center gap-3">
                <LineChart className="w-5 h-5 text-[#f24455]" />
                <span>Price driven by task performance</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border border-[#f24455] flex items-center justify-center text-xs text-[#f24455]">!</div>
                <span>Success is technical accuracy</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AnalogySection;