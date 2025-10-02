import React from 'react';
import type { GameState } from '../types';

interface InstructionsModalProps {
  onStartGame: () => void;
  settings: GameState;
}

const InstructionsModal: React.FC<InstructionsModalProps> = ({ onStartGame, settings }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-6 sm:p-8 w-full max-w-2xl animate-fade-in-up text-slate-300">
        <h2 className="text-xl sm:text-2xl font-bold text-cyan-400 mb-4 text-center">Your Mission Briefing</h2>
        
        <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-4">
            <div>
                <h3 className="font-semibold text-lg text-slate-100 mb-2">The Goal</h3>
                <p>Your objective is to lead your company for <strong>{settings.maxTurns} months</strong>. Success is measured by reaching a final cash balance of at least <strong>${settings.profitTarget.toLocaleString()}</strong>. Failure to do so, or going bankrupt (cash below $0), will result in termination.</p>
            </div>

            <div>
                <h3 className="font-semibold text-lg text-slate-100 mb-3">Key Metrics</h3>
                <ul className="space-y-3">
                    <li className="flex items-start"><span className="text-green-400 mr-3 mt-1"><CashIcon/></span><span><strong>Cash:</strong> Your company's liquid capital. Essential for investments, managing costs, and surviving downturns.</span></li>
                    <li className="flex items-start"><span className="text-purple-400 mr-3 mt-1"><CubeIcon/></span><span><strong>Inventory:</strong> The number of product units you have in stock. Too little risks missing sales; too much ties up cash.</span></li>
                    <li className="flex items-start"><span className="text-amber-400 mr-3 mt-1"><TrendingUpIcon/></span><span><strong>Demand:</strong> The number of units customers want to buy each month. Higher demand can lead to higher revenue.</span></li>
                    <li className="flex items-start"><span className="text-rose-400 mr-3 mt-1"><ShieldCheckIcon/></span><span><strong>Reputation:</strong> Public perception of your company. High reputation can boost demand and provide opportunities.</span></li>
                </ul>
            </div>

            <div>
                <h3 className="font-semibold text-lg text-slate-100 mb-2">Gameplay Loop</h3>
                <p>Each month, you will be presented with a market event. You must choose one of three strategic responses. Your decision will directly impact your company's metrics. Choose wisely, as your actions have consequences.</p>
            </div>

            <div>
                <h3 className="font-semibold text-lg text-slate-100 mb-2">Game Controls</h3>
                <p>You can pause the game at any time during your turn by clicking the <PauseIcon /> icon in the top-right corner. This allows you to step away or think through a complex decision without pressure.</p>
            </div>
            
            <div>
                <h3 className="font-semibold text-lg text-slate-100 mb-3">Strategic Tools</h3>
                <p className="mb-3">Before making a decision, use your command dashboard to gain critical insights. These tools are vital for long-term success:</p>
                <ul className="space-y-3 pl-2">
                    <li className="flex items-start"><span className="text-cyan-400 mr-3 mt-1">&#9679;</span><span><strong>Show Historical Trends:</strong> Visualize your performance over previous months to identify patterns and inform your strategy.</span></li>
                    <li className="flex items-start"><span className="text-cyan-400 mr-3 mt-1">&#9679;</span><span><strong>Get Strategic Forecast:</strong> For a small fee, our AI analysts will provide a confidential briefing on potential future risks and opportunities.</span></li>
                    <li className="flex items-start"><span className="text-cyan-400 mr-3 mt-1">&#9679;</span><span><strong>Analyze Position:</strong> Receive an instant, free AI summary of your company's current strengths and weaknesses to help clarify your immediate situation.</span></li>
                </ul>
            </div>

             <div>
                <h3 className="font-semibold text-lg text-slate-100 mb-2">Administrator Controls</h3>
                <p>This game scenario can be customized from the initial setup screen. An administrator can change the game duration, profit targets, and all starting financial and market conditions to create unique challenges.</p>
            </div>
        </div>

        <button
          onClick={onStartGame}
          className="w-full mt-8 p-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 transition-opacity duration-200"
        >
          I Understand. Let's Begin.
        </button>
      </div>
    </div>
  );
};

// SVG Icons (copied for encapsulation)
const CashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);
const CubeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
);
const TrendingUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
);
const ShieldCheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944a11.955 11.955 0 018.618-3.04 11.955 11.955 0 018.618 3.04 12.02 12.02 0 00-3-14.964z" />
    </svg>
);
const PauseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline-block align-middle" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


export default InstructionsModal;