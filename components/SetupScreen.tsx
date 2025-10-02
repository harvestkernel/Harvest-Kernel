import React, { useState } from 'react';
import type { GameState } from '../types';
import { INITIAL_GAME_STATE } from '../constants';
import Logo from './Logo';

interface SetupScreenProps {
  onGameSetup: (initialState: GameState) => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onGameSetup }) => {
  const [isAdminSetup, setIsAdminSetup] = useState(false);
  const [settings, setSettings] = useState(INITIAL_GAME_STATE);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: parseInt(value, 10) || 0,
    }));
  };

  const handleStartAsPlayer = () => {
    onGameSetup(INITIAL_GAME_STATE);
  };

  const handleStartWithAdminSettings = () => {
    // Basic validation to prevent impossible scenarios
    const finalSettings = {
      ...settings,
      turn: 1, // Always start at turn 1
      maxTurns: Math.max(1, settings.maxTurns),
      cash: Math.max(0, settings.cash),
    };
    onGameSetup(finalSettings);
  };

  return (
    <div className="text-center bg-slate-800/50 border border-slate-700 rounded-xl shadow-2xl p-8 animate-fade-in">
        <div className="mb-6">
            <Logo />
        </div>
        <h2 className="text-3xl font-bold text-slate-100 mb-4">Game Setup</h2>
        
        {!isAdminSetup ? (
            <>
                <p className="text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
                    Choose your experience. Start a standard game as a Player, or configure the scenario as an Administrator.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={handleStartAsPlayer}
                        className="flex-1 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg text-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 transition-all duration-200 transform hover:scale-105"
                    >
                        Start as Player
                    </button>
                    <button
                        onClick={() => setIsAdminSetup(true)}
                        className="flex-1 px-8 py-4 bg-slate-700 text-white font-bold rounded-lg text-lg hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-slate-500 transition-all duration-200 transform hover:scale-105"
                    >
                        Administrator Setup
                    </button>
                </div>
            </>
        ) : (
            <div className="text-left max-w-md mx-auto">
                <p className="text-slate-300 text-center leading-relaxed mb-6">
                    Configure the initial game parameters for a custom scenario.
                </p>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleStartWithAdminSettings(); }}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                          <label htmlFor="maxTurns" className="block text-sm font-medium text-slate-400 mb-1">Months to Play</label>
                          <input type="number" id="maxTurns" name="maxTurns" min="1" value={settings.maxTurns} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-slate-100 focus:ring-cyan-500 focus:border-cyan-500" />
                      </div>
                      <div>
                          <label htmlFor="profitTarget" className="block text-sm font-medium text-slate-400 mb-1">Profit Target ($)</label>
                          <input type="number" id="profitTarget" name="profitTarget" min="0" value={settings.profitTarget} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-slate-100 focus:ring-cyan-500 focus:border-cyan-500" step="50000" />
                      </div>
                      <div>
                          <label htmlFor="cash" className="block text-sm font-medium text-slate-400 mb-1">Starting Cash ($)</label>
                          <input type="number" id="cash" name="cash" value={settings.cash} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-slate-100 focus:ring-cyan-500 focus:border-cyan-500" step="10000" />
                      </div>
                       <div>
                          <label htmlFor="inventory" className="block text-sm font-medium text-slate-400 mb-1">Starting Inventory</label>
                          <input type="number" id="inventory" name="inventory" min="0" value={settings.inventory} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-slate-100 focus:ring-cyan-500 focus:border-cyan-500" />
                      </div>
                      <div>
                          <label htmlFor="demand" className="block text-sm font-medium text-slate-400 mb-1">Starting Demand</label>
                          <input type="number" id="demand" name="demand" min="0" value={settings.demand} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-slate-100 focus:ring-cyan-500 focus:border-cyan-500" />
                      </div>
                      <div>
                          <label htmlFor="reputation" className="block text-sm font-medium text-slate-400 mb-1">Starting Reputation</label>
                          <input type="number" id="reputation" name="reputation" min="0" max="100" value={settings.reputation} onChange={handleInputChange} className="w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-slate-100 focus:ring-cyan-500 focus:border-cyan-500" />
                      </div>
                    </div>
                    <div className="flex gap-4 pt-4">
                       <button
                           type="button"
                           onClick={() => setIsAdminSetup(false)}
                           className="flex-1 px-6 py-3 bg-slate-700 text-white font-bold rounded-lg hover:bg-slate-600 transition-colors"
                       >
                           Back
                       </button>
                        <button
                           type="submit"
                           className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
                       >
                           Launch Scenario
                       </button>
                    </div>
                </form>
            </div>
        )}
    </div>
  );
};

export default SetupScreen;
