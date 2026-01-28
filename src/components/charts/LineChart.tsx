import React from 'react';
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface LineChartProps {
  data: any[];
  lines: { dataKey: string; name: string; color?: string }[];
  height?: number;
  xAxisKey?: string;
  filled?: boolean;
}

const COLORS = ['#404040', '#737373', '#a3a3a3'];

export function LineChart({ data, lines, height = 300, xAxisKey = 'name', filled = false }: LineChartProps) {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      // Check if we have breakdown data for a single selected line (Company)
      const currentData = payload[0].payload;
      
      // Modified logic: Allow breakdown tooltip if we have 1 or 2 lines (Company + optionally Renewable)
      // AND the first line has breakdown data available.
      // This preserves the breakdown tooltip even when the renewable line is added.
      const primaryLineKey = lines[0].dataKey;
      const breakdownData = (lines.length <= 2) && currentData._breakdown && currentData._breakdown[primaryLineKey];

      if (breakdownData) {
        const total = breakdownData.reduce((sum: number, item: any) => sum + item.value, 0);
        
        return (
          <div className="bg-white/95 backdrop-blur-md border border-neutral-200 rounded-xl shadow-xl p-4 min-w-[260px]" style={{ zIndex: 9999, position: 'relative' }}>
            <div className="mb-3 pb-2 border-b border-neutral-200">
              <p className="text-xs font-semibold text-neutral-500">{label}</p>
              <p className="text-sm font-bold text-neutral-900">{lines[0].name} 사업부별 상세</p>
            </div>

            {/* Stacked Bar Graph (Top-down view represented horizontally) */}
            <div className="mb-4">
              <div className="flex w-full h-3 rounded-full overflow-hidden bg-neutral-100">
                {breakdownData.map((item: any, index: number) => {
                  const percentage = total > 0 ? (item.value / total) * 100 : 0;
                  return (
                    <div 
                      key={index}
                      style={{ width: `${percentage}%`, backgroundColor: item.color }}
                      className="h-full transition-all duration-300 relative group/bar"
                    >
                      {/* Optional: Show tooltip on hover over bar segment if needed, but we have the list below */}
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between text-[10px] text-neutral-400 mt-1 px-0.5">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            <div className="space-y-2.5">
              {breakdownData.map((item: any, index: number) => {
                const percentage = total > 0 ? ((item.value / total) * 100).toFixed(1) : '0.0';
                return (
                  <div key={index} className="flex items-start gap-3 p-2 rounded-lg hover:bg-neutral-50 transition-colors">
                    <div 
                      className="w-3 h-3 rounded-full flex-shrink-0 mt-0.5 shadow-sm" 
                      style={{ backgroundColor: item.color }}
                    />
                    <div className="flex flex-col flex-1">
                      <span className="text-xs font-medium text-neutral-600">{item.name}</span>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="text-base font-bold text-neutral-900">{percentage}%</span>
                        <span className="text-xs text-neutral-500">({Math.round(item.value).toLocaleString()} TJ)</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 pt-3 border-t border-neutral-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-neutral-600">총합</span>
                <span className="text-sm font-bold text-neutral-900">{Math.round(total).toLocaleString()} TJ</span>
              </div>
            </div>
          </div>
        );
      }

      // Filter to get only items with stroke color (actual line data with visual representation)
      const lineData = payload.filter((item: any) => item.stroke && item.stroke !== 'none');
      
      // Use lineData if available, otherwise fall back to items with type === 'line'
      const displayData = lineData.length > 0 ? lineData : payload.filter((item: any) => item.type === 'line');
      
      // Calculate total
      const total = displayData.reduce((sum: number, item: any) => sum + (item.value || 0), 0);
      
      return (
        <div className="bg-white/95 backdrop-blur-md border border-neutral-200 rounded-xl shadow-xl p-4 min-w-[220px]" style={{ zIndex: 9999, position: 'relative' }}>
          <p className="text-xs font-semibold text-neutral-900 mb-3 pb-2 border-b border-neutral-200">{label}</p>
          <div className="space-y-2.5">
            {displayData.map((item: any, index: number) => {
              const percentage = total > 0 ? ((item.value / total) * 100).toFixed(1) : '0.0';
              return (
                <div key={index} className="flex items-start gap-3 p-2 rounded-lg hover:bg-neutral-50 transition-colors">
                  <div 
                    className="w-3 h-3 rounded-full flex-shrink-0 mt-0.5 shadow-sm" 
                    style={{ backgroundColor: item.stroke || item.color }}
                  />
                  <div className="flex flex-col flex-1">
                    <span className="text-xs font-medium text-neutral-600">{item.name || item.dataKey}</span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-base font-bold text-neutral-900">{percentage}%</span>
                      <span className="text-xs text-neutral-500">({item.value?.toLocaleString()} TJ)</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-3 pt-3 border-t border-neutral-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-neutral-600">총합</span>
              <span className="text-sm font-bold text-neutral-900">{total.toLocaleString()} TJ</span>
            </div>
          </div>
        </div>
      );
    };
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 10 }}>
        <defs>
          {lines.map((line) => (
            <linearGradient key={`gradient-${line.dataKey}`} id={`gradient-${line.dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={line.color || '#404040'} stopOpacity={0.5} />
              <stop offset="95%" stopColor={line.color || '#404040'} stopOpacity={0.02} />
            </linearGradient>
          ))}
          {/* Shadow gradient for lines */}
          {lines.map((line) => (
            <filter key={`shadow-${line.dataKey}`} id={`shadow-${line.dataKey}`} height="130%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
              <feOffset dx="0" dy="2" result="offsetblur"/>
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.3"/>
              </feComponentTransfer>
              <feMerge>
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          ))}
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.5} vertical={false} />
        <XAxis
          dataKey={xAxisKey}
          tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 500 }}
          stroke="#e5e7eb"
          axisLine={{ strokeWidth: 1.5 }}
          tickLine={false}
        />
        <YAxis 
          tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 500 }} 
          stroke="#e5e7eb"
          axisLine={{ strokeWidth: 1.5 }}
          tickLine={false}
          tickFormatter={(value) => value.toLocaleString()}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#d1d5db', strokeWidth: 1, strokeDasharray: '5 5' }} wrapperStyle={{ zIndex: 1000 }} offset={15} />
        <Legend
          wrapperStyle={{ fontSize: '13px', paddingTop: '20px' }}
          formatter={(value) => <span className="text-sm font-medium text-neutral-700">{value}</span>}
          iconType="circle"
          iconSize={8}
          payload={lines.map((line) => ({
            value: line.name.replace('TOE', 'TJ'),
            type: 'circle',
            color: line.color || '#404040',
            dataKey: line.dataKey
          }))}
        />
        {filled && lines.map((line, index) => (
          <Area
            key={`area-${line.dataKey}`}
            type="monotone"
            dataKey={line.dataKey}
            fill={`url(#gradient-${line.dataKey})`}
            stroke="none"
            legendType="none"
            name=""
          />
        ))}
        {lines.map((line, index) => (
          <Line
            key={line.dataKey}
            type="monotone"
            dataKey={line.dataKey}
            name={line.name}
            stroke={line.color || COLORS[index % COLORS.length]}
            strokeWidth={3}
            dot={{ 
              r: 4, 
              strokeWidth: 2, 
              fill: 'white',
              stroke: line.color || COLORS[index % COLORS.length]
            }}
            activeDot={{ 
              r: 6, 
              strokeWidth: 2, 
              fill: line.color || COLORS[index % COLORS.length],
              stroke: 'white'
            }}
          />
        ))}
      </ComposedChart>
    </ResponsiveContainer>
  );
}