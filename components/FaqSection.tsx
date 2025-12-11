import React, { useState } from 'react';
import { ChevronDown, Plus } from 'lucide-react';

const faqs = [
  {
    question: "What happens if I bet on the wrong model?",
    answer: "Just like a stock market, if the model performs poorly on benchmarks compared to others, its 'share price' will drop. You might lose a portion of your staked value, encouraging careful analysis."
  },
  {
    question: "How are the models actually tested?",
    answer: "Models are queried with a set of secret, high-quality prompts (benchmarks). Their responses are scored algorithmically, and the computation is verified on the Gensyn network to ensure no one faked the results."
  },
  {
    question: "Do I need to own the AI model to participate?",
    answer: "No! You are betting on the *performance* of models hosted by others. You don't need to run GPUs or host LLMs yourself to participate in the prediction market."
  },
  {
    question: "When do I get paid?",
    answer: "You can sell your stake at any time if there is liquidity, or hold until a specific 'epoch' (testing round) concludes and rewards are distributed to winners."
  }
];

const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-slate-900">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="border border-slate-800 rounded-lg bg-slate-950 overflow-hidden transition-all duration-200"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-900 transition-colors"
              >
                <span className="text-lg font-medium text-slate-200">{faq.question}</span>
                <ChevronDown 
                  className={`text-slate-500 transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`} 
                />
              </button>
              
              <div 
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === idx ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 pt-0 text-slate-400 leading-relaxed border-t border-slate-900">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;