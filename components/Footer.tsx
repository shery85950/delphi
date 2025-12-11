import React from 'react';
import { ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0505] border-t border-slate-900 pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-gradient-to-r from-[#660f24] to-[#3f0916] rounded-3xl p-10 md:p-16 text-center border border-[#f24455]/20 relative overflow-hidden mb-20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#f24455]/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 relative z-10">
            Ready to predict the future?
          </h2>
          <p className="text-lg text-rose-100/80 mb-8 max-w-2xl mx-auto relative z-10">
            Join the Delphi Testnet today and start experimenting with risk-free tokens. Experience the next generation of AI consensus.
          </p>
          
          <button className="relative z-10 px-8 py-4 bg-white text-[#660f24] rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl flex items-center gap-2 mx-auto">
            Launch Testnet App
            <ArrowRight size={20} />
          </button>
          
          <p className="mt-4 text-sm text-rose-200/50 relative z-10">
            * Mainnet launch coming Q4 2024
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-slate-600 text-sm border-t border-slate-900 pt-8">
          <p>&copy; 2024 Gensyn Delphi. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-400">Twitter</a>
            <a href="#" className="hover:text-slate-400">Discord</a>
            <a href="#" className="hover:text-slate-400">Docs</a>
            <a href="#" className="hover:text-slate-400">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;