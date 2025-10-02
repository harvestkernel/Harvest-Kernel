import React from 'react';

interface StateSummaryProps {
  summary: string;
  onClose: () => void;
}

const StateSummary: React.FC<StateSummaryProps> = ({ summary, onClose }) => {
  return (
    <div className="bg-slate-800/70 border border-slate-700 rounded-xl shadow-lg p-6 my-6 animate-fade-in relative">
      <h3 className="text-lg font-semibold text-cyan-300 mb-3 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
        Current Position Analysis
      </h3>
      <p className="text-slate-300 leading-relaxed">{summary}</p>
      <button 
        onClick={onClose}
        className="absolute top-3 right-3 text-slate-500 hover:text-slate-300 transition-colors"
        aria-label="Close summary"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default StateSummary;
