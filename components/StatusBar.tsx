
import React from 'react';
import type { GameState } from '../types';

interface StatusBarProps {
  gameState: GameState;
}

const StatItem: React.FC<{ icon: React.ReactElement; label: string; value: string; colorClass: string }> = ({ icon, label, value, colorClass }) => (
  <div className="flex-1 min-w-[120px] bg-slate-800/50 p-3 rounded-lg flex items-center shadow-md border border-slate-700">
    <div className={`mr-3 p-2 rounded-full ${colorClass}`}>
      {icon}
    </div>
    <div>
      <div className="text-xs text-slate-400 uppercase tracking-wider">{label}</div>
      <div className="text-lg font-bold text-slate-100">{value}</div>
    </div>
  </div>
);

const StatusBar: React.FC<StatusBarProps> = ({ gameState }) => {
  return (
    <div className="p-2 bg-slate-900/50 rounded-xl border border-slate-700/50 sticky top-4 z-10 backdrop-blur-sm">
        <div className="flex flex-wrap gap-3 sm:gap-4 justify-center">
        <StatItem
            icon={<CalendarIcon />}
            label="Month"
            value={`${gameState.turn} / ${gameState.maxTurns}`}
            colorClass="bg-sky-500/20 text-sky-400"
        />
        <StatItem
            icon={<CashIcon />}
            label="Cash"
            value={`$${gameState.cash.toLocaleString()}`}
            colorClass="bg-green-500/20 text-green-400"
        />
        <StatItem
            icon={<CubeIcon />}
            label="Inventory"
            value={`${gameState.inventory.toLocaleString()} u`}
            colorClass="bg-purple-500/20 text-purple-400"
        />
        <StatItem
            icon={<TrendingUpIcon />}
            label="Demand"
            value={`${gameState.demand.toLocaleString()} u`}
            colorClass="bg-amber-500/20 text-amber-400"
        />
        <StatItem
            icon={<ShieldCheckIcon />}
            label="Reputation"
            value={`${gameState.reputation} / 100`}
            colorClass="bg-rose-500/20 text-rose-400"
        />
        </div>
    </div>
  );
};

// SVG Icons
const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);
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

export default StatusBar;
