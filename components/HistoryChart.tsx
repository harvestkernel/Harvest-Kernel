import React, { useState } from 'react';
import type { GameState } from '../types';

// A reusable, dependency-free SVG line chart component
interface LineChartProps {
  title: string;
  data: GameState[];
  metric: keyof Pick<GameState, 'cash' | 'inventory' | 'demand'>;
  color: string;
  formatValue: (value: number) => string;
}

const LineChart: React.FC<LineChartProps> = ({ title, data, metric, color, formatValue }) => {
    const [tooltip, setTooltip] = useState<{ visible: boolean; content: string; x: number; y: number; position: 'top' | 'bottom' } | null>(null);
    const width = 300;
    const height = 150;
    const padding = 25;

    const values = data.map(d => d[metric] as number);
    const maxVal = Math.max(...values, 0);
    const minVal = Math.min(...values);
    const yMin = minVal < 0 ? minVal : 0; 
    const range = maxVal - yMin;

    if (data.length < 2) {
        return <div className="text-center text-slate-500">Not enough data to display chart.</div>;
    }

    const points = data.map((d, i) => {
        const value = d[metric] as number;
        const x = padding + (i / (data.length - 1)) * (width - padding * 2);
        const y = (height - padding) - (range > 0 ? ((value - yMin) / range) * (height - padding * 2) : (height - padding * 2) / 2);
        return { x, y };
    });

    const handleMouseOver = (dataPoint: GameState, point: { x: number; y: number }) => {
        // Reposition tooltip to bottom if it's near the top of the chart
        const isNearTop = point.y < padding + (height - padding * 2) * 0.3;
        setTooltip({
            visible: true,
            content: `Month ${dataPoint.turn}: ${formatValue(dataPoint[metric] as number)}`,
            x: point.x,
            y: point.y,
            position: isNearTop ? 'bottom' : 'top',
        });
    };

    const handleMouseOut = () => {
        setTooltip(null);
    };

    const pathD = points.map((p, i) => (i === 0 ? 'M' : 'L') + `${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ');

    return (
        <div className="relative bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <h3 className="text-center font-semibold text-slate-300 mb-2">{title}</h3>
            <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Line chart for ${title}`} onMouseLeave={handleMouseOut}>
                {/* Y-Axis Labels */}
                <text x={padding - 4} y={padding} textAnchor="end" fill="#94a3b8" fontSize="10">{formatValue(maxVal)}</text>
                <text x={padding - 4} y={height - padding + 3} textAnchor="end" fill="#94a3b8" fontSize="10">{formatValue(yMin)}</text>

                {/* X-Axis Labels */}
                <text x={padding} y={height - 5} textAnchor="middle" fill="#94a3b8" fontSize="10">{data[0].turn}</text>
                <text x={width - padding} y={height - 5} textAnchor="middle" fill="#94a3b8" fontSize="10">{data[data.length - 1].turn}</text>
                <text x={width / 2} y={height - 5} textAnchor="middle" fill="#94a3b8" fontSize="10">Month</text>

                {/* Chart Path */}
                <path d={pathD} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                
                {/* Data Points (Visible) */}
                {points.map((p, i) => (
                    <circle key={`visible-${i}`} cx={p.x} cy={p.y} r="3" fill={color} style={{ pointerEvents: 'none' }} />
                ))}

                {/* Data Points (Hover targets) */}
                {points.map((p, i) => (
                    <circle
                        key={`hitbox-${i}`}
                        cx={p.x}
                        cy={p.y}
                        r="8" // Larger, invisible hover area
                        fill="transparent"
                        onMouseOver={() => handleMouseOver(data[i], p)}
                    />
                ))}
            </svg>
            {/* Tooltip */}
            {tooltip && tooltip.visible && (
                <div
                    className="absolute bg-slate-950 text-slate-200 text-xs rounded-md py-1 px-3 shadow-lg pointer-events-none border border-slate-700 animate-fade-in"
                    style={{
                        left: `${tooltip.x}px`,
                        top: `${tooltip.y}px`,
                        transform: tooltip.position === 'top' 
                            ? 'translate(-50%, -150%)' // Position above the data point
                            : 'translate(-50%, 50%)',  // Position below the data point
                        whiteSpace: 'nowrap'
                    }}
                >
                    {tooltip.content}
                </div>
            )}
        </div>
    );
};


// The main container component for the history charts
interface HistoryChartProps {
  history: GameState[];
}

const HistoryChart: React.FC<HistoryChartProps> = ({ history }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl shadow-2xl p-6 sm:p-8 animate-fade-in mb-8">
      <h2 className="text-xl sm:text-2xl font-bold text-cyan-400 mb-6 text-center">Historical Trends</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <LineChart 
          title="Cash" 
          data={history} 
          metric="cash" 
          color="#4ade80" // green-400
          formatValue={(v) => `$${v.toLocaleString()}`} 
        />
        <LineChart 
          title="Inventory" 
          data={history} 
          metric="inventory" 
          color="#a78bfa" // purple-400
          formatValue={(v) => `${v.toLocaleString()} u`} 
        />
        <LineChart 
          title="Demand" 
          data={history} 
          metric="demand" 
          color="#facc15" // amber-400
          formatValue={(v) => `${v.toLocaleString()} u`} 
        />
      </div>
    </div>
  );
};

export default HistoryChart;
