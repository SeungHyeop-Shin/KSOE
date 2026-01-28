import React from 'react';

interface ChartPlaceholderProps {
  type: 'donut' | 'line' | 'bar' | 'waterfall' | 'timeline';
  height?: string;
  label?: string;
}

export function ChartPlaceholder({ type, height = '300px', label }: ChartPlaceholderProps) {
  return (
    <div 
      className="bg-neutral-100 border border-neutral-300 flex items-center justify-center"
      style={{ height }}
    >
      <div className="text-center">
        <div className="text-neutral-400 text-sm mb-1">[{type.toUpperCase()} CHART]</div>
        {label && <div className="text-neutral-500 text-xs">{label}</div>}
      </div>
    </div>
  );
}
