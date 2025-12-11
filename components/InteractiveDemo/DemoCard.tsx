import React from 'react';
import { TrendingUp, Cpu } from 'lucide-react';
import { Model } from '../../types';

interface DemoCardProps {
  model: Model;
  isSelected: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export const DemoCard: React.FC<DemoCardProps> = ({ model, isSelected, onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative w-full text-left p-5 rounded-xl transition-all duration-300 border
        ${isSelected 
          ? `bg-${model.color}-500/10 border-${model.color}-500 ring-1 ring-${model.color}-500` 
          : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 hover:bg-slate-800/60'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      <div className="flex justify-between items-start mb-3">
        <div className={`p-2 rounded-lg bg-${model.color}-500/20 text-${model.color}-400`}>
          <Cpu className="w-6 h-6" />
        </div>
        <div className="flex items-center gap-1 text-green-400 text-sm font-medium bg-green-500/10 px-2 py-1 rounded">
          <TrendingUp className="w-3 h-3" />
          +{model.trend}%
        </div>
      </div>
      
      <h3 className="text-lg font-bold text-white mb-1">{model.name}</h3>
      <p className="text-slate-400 text-xs mb-3">{model.description}</p>
      
      <div className="flex justify-between items-center text-sm border-t border-white/5 pt-3">
        <span className="text-slate-400">Current Price</span>
        <span className="text-white font-mono font-bold">${model.basePrice.toFixed(2)}</span>
      </div>

      {isSelected && (
        <div className="absolute -top-2 -right-2 bg-white text-slate-900 text-xs font-bold px-2 py-1 rounded-full shadow-lg">
          Selected
        </div>
      )}
    </button>
  );
};