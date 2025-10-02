
import React from 'react';
import type { GameEvent } from '../types';

interface EventCardProps {
  event: GameEvent;
  onChoice: (choice: string) => void;
  disabled?: boolean;
}

const EventCard: React.FC<EventCardProps> = ({ event, onChoice, disabled }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl shadow-2xl p-6 sm:p-8 animate-fade-in">
      <h2 className="text-xl sm:text-2xl font-bold text-cyan-400 mb-4">A New Event Is Unfolding...</h2>
      <p className="text-slate-300 leading-relaxed mb-8">{event.description}</p>
      
      <div className="flex flex-col space-y-4">
        <h3 className="text-lg font-semibold text-slate-100">What's your move?</h3>
        {event.choices.map((choice, index) => (
          <button
            key={index}
            onClick={() => onChoice(choice)}
            disabled={disabled}
            className="w-full text-left p-4 bg-slate-700/50 border border-slate-600 rounded-lg hover:bg-cyan-500/20 hover:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 transition-all duration-200 ease-in-out transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:scale-100 disabled:hover:bg-slate-700/50 disabled:hover:border-slate-600"
          >
            <span className="font-medium text-slate-200">{choice}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default EventCard;
