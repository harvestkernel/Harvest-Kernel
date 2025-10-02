
import React from 'react';
import type { EventOutcome } from '../types';

interface OutcomeModalProps {
  outcome: EventOutcome;
  onNextTurn: () => void;
}

const formatChange = (value: number, isCurrency = false) => {
    const prefix = value >= 0 ? '+' : '';
    const formattedValue = isCurrency ? `$${Math.abs(value).toLocaleString()}` : Math.abs(value).toLocaleString();
    const colorClass = value >= 0 ? 'text-green-400' : 'text-red-400';
    return <span className={colorClass}>{prefix}{formattedValue}</span>;
}

const OutcomeModal: React.FC<OutcomeModalProps> = ({ outcome, onNextTurn }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-6 sm:p-8 w-full max-w-lg animate-fade-in-up">
        <h2 className="text-xl sm:text-2xl font-bold text-cyan-400 mb-4">Turn Resolution</h2>
        <p className="text-slate-300 leading-relaxed mb-6">{outcome.narrative}</p>
        
        <div className="bg-slate-900/50 rounded-lg p-4 space-y-3 mb-8">
            <div className="flex justify-between items-center"><span className="text-slate-400">Cash:</span> <span className="font-mono font-semibold">{formatChange(outcome.cashChange, true)}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-400">Inventory:</span> <span className="font-mono font-semibold">{formatChange(outcome.inventoryChange)}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-400">Demand:</span> <span className="font-mono font-semibold">{formatChange(outcome.demandChange)}</span></div>
            <div className="flex justify-between items-center"><span className="text-slate-400">Reputation:</span> <span className="font-mono font-semibold">{formatChange(outcome.reputationChange)}</span></div>
        </div>

        <button
          onClick={onNextTurn}
          className="w-full p-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 transition-opacity duration-200"
        >
          Proceed to Next Month
        </button>
      </div>
    </div>
  );
};

export default OutcomeModal;
