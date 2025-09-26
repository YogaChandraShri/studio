"use client";

import { useMemo } from 'react';

interface SpeedometerProps {
  value: number;
  min: number;
  max: number;
}

const Speedometer = ({ value, min, max }: SpeedometerProps) => {
  const angle = useMemo(() => {
    const range = max - min;
    if (range <= 0) return -90;
    const valueInRange = Math.max(0, Math.min(value - min, range));
    const percentage = valueInRange / range;
    return percentage * 180 - 90;
  }, [value, min, max]);

  const formatTick = (val: number) => {
    if (val >= 10000000) return `${(val / 10000000).toFixed(1)}Cr`;
    if (val >= 100000) return `${(val / 100000).toFixed(1)}L`;
    if (val >= 1000) return `${(val / 1000).toFixed(1)}k`;
    return val;
  };

  return (
    <div className="relative w-full max-w-xs mx-auto aspect-[2/1] overflow-hidden">
      <svg
        viewBox="0 0 200 100"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--secondary))" />
            <stop offset="100%" stopColor="hsl(var(--primary))" />
          </linearGradient>
        </defs>
        
        {/* Background Arc */}
        <path
          d="M 20 90 A 80 80 0 0 1 180 90"
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth="12"
          strokeLinecap="round"
        />
        
        {/* Filled Arc */}
        <path
          d="M 20 90 A 80 80 0 0 1 180 90"
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray="251.2"
          strokeDashoffset={251.2 * (1 - (angle + 90) / 180)}
          className="transition-all duration-500 ease-out"
        />

        {/* Needle */}
        <g transform={`rotate(${angle} 100 90)`} className="transition-transform duration-500 ease-out">
          <polygon points="100,20 105,90 95,90" fill="hsl(var(--accent))" />
          <circle cx="100" cy="90" r="5" fill="hsl(var(--accent))" />
        </g>

        {/* Ticks and Labels */}
        <text x="20" y="100" textAnchor="middle" fontSize="10" fill="hsl(var(--muted-foreground))" className="font-semibold">{formatTick(min)}</text>
        <text x="180" y="100" textAnchor="middle" fontSize="10" fill="hsl(var(--muted-foreground))" className="font-semibold">{formatTick(max)}</text>
      </svg>
    </div>
  );
};

export default Speedometer;
