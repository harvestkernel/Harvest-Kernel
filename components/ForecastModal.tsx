import React from 'react';

interface ForecastModalProps {
  forecasts: string[];
  onClose: () => void;
}

const ForecastModal: React.FC<ForecastModalProps> = ({ forecasts, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-6 sm:p-8 w-full max-w-lg animate-fade-in-up">
        <h2 className="text-xl sm:text-2xl font-bold text-cyan-400 mb-4 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Market Intelligence Report
        </h2>
        <p className="text-slate-400 leading-relaxed mb-6">
            Our analysts have identified the following potential developments based on your current market position:
        </p>
        
        <ul className="space-y-4 mb-8">
            {forecasts.map((item, index) => (
                <li key={index} className="flex items-start">
                    <span className="text-cyan-400 font-bold mr-3">›</span>
                    <p className="text-slate-300">{item}</p>
                </li>
            ))}
        </ul>

        <button
          onClick={onClose}
          className="w-full p-3 bg-slate-700 text-white font-bold rounded-lg hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 transition-colors duration-200"
        >
          Understood
        </button>
      </div>
    </div>
  );
};

export default ForecastModal;