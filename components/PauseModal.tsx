
import React from 'react';

interface PauseModalProps {
  onResume: () => void;
}

const PauseModal: React.FC<PauseModalProps> = ({ onResume }) => {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-[60]">
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-8 w-full max-w-sm text-center animate-fade-in-up">
        <h2 className="text-3xl font-bold text-cyan-400 mb-4">Game Paused</h2>
        <p className="text-slate-300 mb-8">Take your time. Your empire awaits your command.</p>
        <button
          onClick={onResume}
          className="w-full p-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 transition-opacity duration-200"
        >
          Resume Game
        </button>
      </div>
    </div>
  );
};

export default PauseModal;
