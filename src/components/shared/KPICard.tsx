import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  unit: string;
  change?: number;
  changeLabel?: string;
}

export function KPICard({ title, value, unit, change, changeLabel }: KPICardProps) {
  const isPositive = change !== undefined && change >= 0;
  
  return (
    <div className="group relative bg-white rounded-xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 border border-neutral-200/50 hover:border-[#00AD1D]/30 overflow-hidden">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00AD1D]/0 to-[#008233]/0 group-hover:from-[#00AD1D]/5 group-hover:to-[#008233]/5 transition-all duration-300 pointer-events-none" />
      
      {/* Content */}
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-medium text-neutral-500 whitespace-nowrap">
            {title}
          </p>
          {change !== undefined && (
            <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full ${
              isPositive 
                ? 'bg-red-50 text-red-600' 
                : 'bg-blue-50 text-blue-600'
            }`}>
              {isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              <span className="text-xs font-semibold">{Math.abs(change)}%</span>
            </div>
          )}
        </div>
        
        <div className="flex items-baseline gap-2 mb-1">
          <h2 className="text-3xl font-bold text-neutral-900 tracking-tight">
            {value}
          </h2>
          <span className="text-sm font-medium text-neutral-500">{unit}</span>
        </div>
        
        {changeLabel && (
          <p className="text-xs text-neutral-400 font-medium mt-1">
            {changeLabel}
          </p>
        )}
      </div>
      
      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00AD1D]/0 via-[#00AD1D] to-[#008233]/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </div>
  );
}