import React from 'react';
import type { GameState } from '../types';
import Logo from './Logo';

interface WelcomeScreenProps {
  onStart: () => void;
  settings: GameState;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart, settings }) => {
  return (
    <div className="text-center bg-slate-800/50 border border-slate-700 rounded-xl shadow-2xl p-8 animate-fade-in">
        <div className="mb-6">
            <Logo />
        </div>
        <h2 className="text-3xl font-bold text-slate-100 mb-4">Welcome, CEO!</h2>
        <p className="text-slate-300 max-w-2xl mx-auto leading-relaxed mb-6">
            You've been appointed the new head of operations. Your task is to navigate the volatile market for <strong>{settings.maxTurns} months</strong> and grow the company's value. 
            Face unexpected challenges, make critical decisions, and try to reach a final cash balance of at least <strong>${settings.profitTarget.toLocaleString()}</strong>.
        </p>
        <p className="text-slate-400 mb-8">
            The board is watching. Good luck.
        </p>
        <button
          onClick={onStart}
          className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg text-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 transition-opacity duration-200 transform hover:scale-105"
        >
          View Mission Briefing
        </button>
    </div>
  );
};

export default WelcomeScreen;
