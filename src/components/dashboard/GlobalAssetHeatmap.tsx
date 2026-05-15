"use client";

import React from 'react';
import { SECTOR_PERFORMANCE } from '@/app/lib/market-engine';

export const GlobalAssetHeatmap = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-2 h-full">
      {SECTOR_PERFORMANCE.map((sector) => {
        const isPositive = sector.value > 0;
        const opacity = Math.min(0.9, Math.abs(sector.value) / 3 + 0.1);
        
        return (
          <div 
            key={sector.name}
            className="group relative flex flex-col justify-between p-3 rounded-md overflow-hidden transition-all duration-500 hover:scale-[1.02] cursor-pointer"
            style={{ 
              backgroundColor: isPositive 
                ? `hsla(142, 70%, 50%, ${opacity})` 
                : `hsla(0, 84%, 60%, ${opacity})`
            }}
          >
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex justify-between items-start">
              <span className="font-headline font-bold text-xs tracking-tight uppercase">
                {sector.name}
              </span>
              <span className="text-[10px] font-mono font-medium bg-black/20 px-1 rounded">
                {isPositive ? '+' : ''}{sector.value}%
              </span>
            </div>
            <div className="mt-2">
              <div className="w-full bg-black/20 h-1 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white/50" 
                  style={{ width: `${sector.sentiment}%` }} 
                />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-[8px] uppercase tracking-tighter opacity-70">Sentiment</span>
                <span className="text-[8px] font-mono">{sector.sentiment}%</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};