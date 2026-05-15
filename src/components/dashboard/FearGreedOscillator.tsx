"use client";

import React, { useEffect, useState } from 'react';

export const FearGreedOscillator = () => {
  const [value, setValue] = useState(50);

  useEffect(() => {
    const timer = setInterval(() => {
      setValue(prev => {
        const drift = (Math.random() - 0.5) * 10;
        return Math.max(0, Math.min(100, prev + drift));
      });
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const rotation = (value / 100) * 180 - 90;
  
  const getColor = (v: number) => {
    if (v < 33) return "hsl(0, 84%, 60%)";
    if (v < 66) return "hsl(43, 74%, 66%)";
    return "hsl(142, 70%, 50%)";
  };

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-4">
      <div className="relative w-48 h-24 overflow-hidden">
        <svg viewBox="0 0 100 50" className="w-full h-full">
          <path
            d="M 10 50 A 40 40 0 0 1 90 50"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-muted/30"
          />
          <path
            d="M 10 50 A 40 40 0 0 1 90 50"
            fill="none"
            stroke={getColor(value)}
            strokeWidth="8"
            strokeDasharray="125.6"
            strokeDashoffset={125.6 - (value / 100) * 125.6}
            className="transition-all duration-1000 ease-in-out"
          />
          <line
            x1="50" y1="50"
            x2="50" y2="15"
            stroke="white"
            strokeWidth="2"
            transform={`rotate(${rotation} 50 50)`}
            className="transition-transform duration-1000 cubic-bezier(0.175, 0.885, 0.32, 1.275)"
          />
        </svg>
      </div>
      <div className="text-center">
        <div className="text-3xl font-headline font-bold" style={{ color: getColor(value) }}>
          {value.toFixed(0)}
        </div>
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
          Psychology Index
        </div>
      </div>
    </div>
  );
};