import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="flex justify-center items-center py-2" aria-label="Supply Chain Tycoon Logo">
      <svg width="310" height="50" viewBox="0 0 310 50">
        <defs>
          <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#22d3ee' }} /> {/* cyan-400 */}
            <stop offset="100%" style={{ stopColor: '#3b82f6' }} /> {/* blue-500 */}
          </linearGradient>
        </defs>
        
        {/* Icon */}
        <g transform="translate(0, 5)">
            {/* Main swooping path representing growth and connection */}
            <path
                d="M5,35 C20,35 20,5 35,5"
                fill="none"
                stroke="url(#logo-gradient)"
                strokeWidth="4"
                strokeLinecap="round"
            />
            {/* Dashed line representing a secondary path/plan */}
             <path
                d="M5,15 C20,15 20,35 35,35"
                fill="none"
                stroke="#64748b" // slate-500
                strokeWidth="2"
                strokeDasharray="3 3"
                strokeLinecap="round"
            />
            {/* Nodes */}
            <circle cx="5" cy="35" r="5" fill="#0f172a" stroke="url(#logo-gradient)" strokeWidth="2" />
            <circle cx="35" cy="5" r="5" fill="#0f172a" stroke="url(#logo-gradient)" strokeWidth="2" />
            <circle cx="5" cy="15" r="3" fill="#64748b" />
            <circle cx="35" cy="35" r="3" fill="#64748b" />
        </g>

        {/* Text */}
        <text 
          x="50" 
          y="34" 
          fontFamily="Inter, sans-serif" 
          fontSize="26" 
          fontWeight="800" 
          fill="url(#logo-gradient)"
          letterSpacing="-1"
        >
          Supply Chain
        </text>
        <text 
          x="223" 
          y="34" 
          fontFamily="Inter, sans-serif" 
          fontSize="26" 
          fontWeight="500" 
          fill="#e2e8f0" // slate-200
          letterSpacing="-1"
        >
          Tycoon
        </text>
      </svg>
    </div>
  );
};

export default Logo;