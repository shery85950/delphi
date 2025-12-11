import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle2, DollarSign, Trophy, PlayCircle, BarChart3, ArrowRight } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts';
import { Model, DemoState } from '../../types';
import { DemoCard } from './DemoCard';

// Updated models with warmer/earthier color themes
const INITIAL_MODELS: Model[] = [
  { id: 'alpha', name: 'Alpha-GPT', type: 'LLM', basePrice: 120, trend: 12, description: 'High reasoning capabilities', color: 'rose' },
  { id: 'beta', name: 'Beta-Claude', type: 'LLM', basePrice: 115, trend: 8, description: 'Excellent creative writing', color: 'orange' },
  { id: 'gamma', name: 'Gamma-Llama', type: 'LLM', basePrice: 95, trend: 15, description: 'Efficient open source', color: 'amber' },
  { id: 'delta', name: 'Delta-Mistral', type: 'SLM', basePrice: 80, trend: 5, description: 'Fast and lightweight', color: 'red' },
];

const INITIAL_CHART_DATA = [
  { time: '10:00', value: 100 },
  { time: '10:05', value: 102 },
  { time: '10:10', value: 101 },
  { time: '10:15', value: 104 },
  { time: '10:20', value: 103 },
  { time: '10:25', value: 106 },
];

const InteractiveDemo: React.FC = () => {
  const [state, setState] = useState<DemoState>({
    step: 0,
    selectedModelId: null,
    models: INITIAL_MODELS,
    simulationData: INITIAL_MODELS.map(m => ({ name: m.name, score: 0 })),
    chartData: INITIAL_CHART_DATA,
  });

  const [simulationRunning, setSimulationRunning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  const selectedModel = state.models.find(m => m.id === state.selectedModelId);

  // Handlers
  const selectModel = (id: string) => {
    setState(prev => ({ ...prev, selectedModelId: id }));
  };

  const nextStep = () => {
    setState(prev => ({ ...prev, step: Math.min(prev.step + 1, 3) }));
  };

  const buyStake = () => {
    // Simulate price pump
    const newData = [
      ...state.chartData,
      { time: '10:30', value: 108 },
      { time: '10:35', value: 115 },
      { time: '10:40', value: 125 },
    ];
    setState(prev => ({ ...prev, chartData: newData }));
    setTimeout(nextStep, 1500); // Auto advance after "purchase" animation
  };

  // Simulation Loop
  useEffect(() => {
    if (state.step === 2 && !simulationRunning && !winner) {
      setSimulationRunning(true);
    }
  }, [state.step, simulationRunning, winner]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (simulationRunning) {
      interval = setInterval(() => {
        setState(prev => {
          // Randomly increment scores
          const newScores = prev.simulationData.map(d => ({
            ...d,
            score: Math.min(100, d.score + Math.random() * 15)
          }));

          // Check for winner
          const hasWinner = newScores.some(d => d.score >= 100);
          
          if (hasWinner) {
            setSimulationRunning(false);
            const winningModelName = newScores.reduce((a, b) => a.score > b.score ? a : b).name;
            setWinner(winningModelName);
            setTimeout(() => nextStep(), 1000);
          }

          return { ...prev, simulationData: newScores };
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [simulationRunning]);

  const resetDemo = () => {
    setState({
      step: 0,
      selectedModelId: null,
      models: INITIAL_MODELS,
      simulationData: INITIAL_MODELS.map(m => ({ name: m.name, score: 0 })),
      chartData: INITIAL_CHART_DATA,
    });
    setWinner(null);
    setSimulationRunning(false);
  };

  return (
    <section id="demo-section" className="py-24 bg-[#0f0708] relative overflow-hidden">
        {/* Background blob for atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#660f24]/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">How Delphi Works</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Experience the prediction market mechanism in 4 simple steps.
          </p>
        </div>

        {/* Progress Stepper */}
        <div className="flex justify-between max-w-3xl mx-auto mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-900 -z-10 rounded-full"></div>
          <div className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-[#660f24] to-[#f24455] -z-10 rounded-full transition-all duration-700" style={{ width: `${(state.step / 3) * 100}%` }}></div>
          
          {['Pick Model', 'Buy Stake', 'Compete', 'Rewards'].map((label, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                state.step >= idx 
                  ? 'bg-[#f24455] border-2 border-[#f24455] text-white shadow-[0_0_15px_rgba(242,68,85,0.4)]' 
                  : 'bg-slate-900 border-2 border-slate-700 text-slate-500'
              }`}>
                {state.step > idx ? <CheckCircle2 size={20} /> : idx + 1}
              </div>
              <span className={`text-sm font-medium ${state.step >= idx ? 'text-white' : 'text-slate-600'}`}>{label}</span>
            </div>
          ))}
        </div>

        {/* Interactive Container */}
        <div className="glass-card rounded-2xl p-8 min-h-[500px] flex flex-col justify-center items-center relative overflow-hidden ring-1 ring-[#f24455]/20 shadow-2xl bg-gradient-to-b from-white/5 to-transparent">
          
          {/* STEP 1: CHOOSE */}
          {state.step === 0 && (
            <div className="w-full animate-fade-in">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">Step 1: Trust Your Instincts</h3>
                <p className="text-slate-400">Review the models and pick the one you think will outperform the others.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {state.models.map(model => (
                  <DemoCard 
                    key={model.id} 
                    model={model} 
                    isSelected={state.selectedModelId === model.id}
                    onClick={() => selectModel(model.id)}
                  />
                ))}
              </div>
              <div className="mt-8 text-center">
                <button 
                  onClick={nextStep}
                  disabled={!state.selectedModelId}
                  className="px-8 py-3 bg-gradient-to-r from-[#f24455] to-[#660f24] rounded-lg font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(242,68,85,0.3)] hover:scale-105 transition-all"
                >
                  Select {selectedModel?.name || 'Model'}
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: BUY */}
          {state.step === 1 && selectedModel && (
            <div className="w-full max-w-2xl animate-fade-in">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">Step 2: Place Your Stake</h3>
                <p className="text-slate-400">Buying shares increases the model's price, signaling your confidence.</p>
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1 w-full bg-slate-900/50 p-6 rounded-xl border border-white/5">
                  <div className="flex justify-between items-end mb-4">
                    <div>
                      <h4 className="text-slate-400 text-sm">Market Price</h4>
                      <div className="text-3xl font-bold text-white flex items-center gap-2">
                        ${state.chartData[state.chartData.length - 1].value.toFixed(2)}
                        <span className="text-sm font-normal text-emerald-400 bg-emerald-900/30 px-2 py-0.5 rounded">+12%</span>
                      </div>
                    </div>
                    <div className="text-right">
                       <h4 className="text-slate-400 text-sm">Your Stake</h4>
                       <div className="text-xl font-bold text-[#f24455]">100 Shares</div>
                    </div>
                  </div>
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={state.chartData}>
                        <defs>
                          <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f24455" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#f24455" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
                        <Area 
                          type="monotone" 
                          dataKey="value" 
                          stroke="#f24455" 
                          strokeWidth={3}
                          fillOpacity={1} 
                          fill="url(#colorPrice)" 
                          animationDuration={1500}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                
                <div className="flex flex-col gap-4">
                   <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                      <div className="flex justify-between mb-2">
                        <span className="text-slate-400">Entry Cost</span>
                        <span className="text-white font-mono">$500.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Fees</span>
                        <span className="text-white font-mono">$1.50</span>
                      </div>
                   </div>
                   <button 
                    onClick={buyStake}
                    className="w-full px-8 py-4 bg-[#f24455] hover:bg-[#d13a49] text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg"
                   >
                     <DollarSign size={20} />
                     Confirm Investment
                   </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: COMPETE */}
          {state.step === 2 && (
             <div className="w-full max-w-3xl animate-fade-in">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">Step 3: Benchmark Competition</h3>
                <p className="text-slate-400">Models are tested on verfiable tasks (Coding, Math, Logic).</p>
              </div>
              
              <div className="space-y-6">
                {state.simulationData.map((data, idx) => (
                  <div key={idx} className="relative">
                    <div className="flex justify-between mb-2 text-sm font-medium">
                      <span className={data.name === selectedModel?.name ? "text-[#f24455] font-bold" : "text-slate-300"}>
                        {data.name} {data.name === selectedModel?.name && "(You)"}
                      </span>
                      <span className="text-slate-500">{Math.round(data.score)}% Complete</span>
                    </div>
                    <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ease-out ${
                           data.name === selectedModel?.name ? 'bg-gradient-to-r from-[#f24455] to-[#660f24]' : 'bg-slate-700'
                        }`}
                        style={{ width: `${data.score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex justify-center text-slate-500 text-sm animate-pulse">
                Running decentralized verification (PoW)...
              </div>
             </div>
          )}

          {/* STEP 4: RESULTS */}
          {state.step === 3 && (
            <div className="w-full text-center animate-fade-in">
               <div className="mb-6 inline-flex p-4 bg-[#f24455]/10 rounded-full text-[#f24455] border border-[#f24455]/30">
                 <Trophy size={48} />
               </div>
               
               <h3 className="text-4xl font-bold text-white mb-2">
                 Winner: <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f24455] to-amber-500">{winner}</span>
               </h3>
               
               <p className="text-xl text-slate-300 mb-8">
                 {winner === selectedModel?.name 
                   ? "Congratulations! Your prediction was correct." 
                   : `Better luck next time. You bet on ${selectedModel?.name}.`}
               </p>

               {winner === selectedModel?.name && (
                 <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-8">
                    <div className="bg-slate-800/50 p-4 rounded-lg border border-[#f24455]/20">
                      <div className="text-slate-400 text-xs uppercase mb-1">Initial Stake</div>
                      <div className="text-white font-mono font-bold">$500</div>
                    </div>
                    <div className="bg-slate-800/50 p-4 rounded-lg border border-[#f24455]/20">
                      <div className="text-slate-400 text-xs uppercase mb-1">Reward</div>
                      <div className="text-[#f24455] font-mono font-bold">+$125</div>
                    </div>
                    <div className="bg-slate-800/50 p-4 rounded-lg border border-[#f24455]/20">
                      <div className="text-slate-400 text-xs uppercase mb-1">Total ROI</div>
                      <div className="text-[#f24455] font-mono font-bold">25%</div>
                    </div>
                 </div>
               )}

               <button 
                onClick={resetDemo}
                className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white font-medium transition-all flex items-center gap-2 mx-auto hover:border-[#f24455]/50"
               >
                 <PlayCircle size={20} />
                 Replay Simulation
               </button>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

export default InteractiveDemo;