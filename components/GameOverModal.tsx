
import React from 'react';
import type { GameResult } from '../types';

interface GameOverModalProps {
  result: GameResult;
  onRestart: () => void;
}

const GameOverModal: React.FC<GameOverModalProps> = ({ result, onRestart }) => {
  const titleColor = result.win ? 'text-green-400' : 'text-red-400';
  const buttonGradient = result.win 
    ? 'from-green-500 to-emerald-600'
    : 'from-cyan-500 to-blue-600';

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-6 sm:p-8 w-full max-w-lg text-center animate-fade-in-up">
        <h2 className={`text-2xl sm:text-3xl font-bold ${titleColor} mb-4`}>
          {result.win ? 'Mission Accomplished!' : 'Game Over'}
        </h2>
        
        <p className="text-slate-300 leading-relaxed">{result.message}</p>
        
        {/* Debrief Section */}
        <div className="text-left my-8 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4 text-center">Final Performance Review</h3>
            {!result.debrief ? (
                <div className="flex flex-col items-center justify-center space-y-2 py-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-slate-500"></div>
                    <p className="text-slate-400 text-sm animate-pulse">Analyzing your performance...</p>
                </div>
            ) : (
                <div className="space-y-6">
                    <div>
                        <h4 className="font-semibold text-green-400 mb-2">What Went Well</h4>
                        <ul className="list-disc list-inside space-y-2 text-slate-300 pl-2">
                            {result.debrief.strengths.map((item, index) => <li key={`s-${index}`}>{item}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-red-400 mb-2">Opportunities for Improvement</h4>
                            <ul className="list-disc list-inside space-y-2 text-slate-300 pl-2">
                            {result.debrief.weaknesses.map((item, index) => <li key={`w-${index}`}>{item}</li>)}
                        </ul>
                    </div>
                </div>
            )}
        </div>

        <button
          onClick={onRestart}
          className={`w-full p-3 bg-gradient-to-r ${buttonGradient} text-white font-bold rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 transition-opacity duration-200`}
        >
          Return to Setup
        </button>
      </div>
    </div>
  );
};

export default GameOverModal;
