import React from 'react';
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface BarChartProps {
  data: any[];
  bars: { dataKey: string; name: string; color?: string }[];
  height?: number;
  xAxisKey?: string;
  stacked?: boolean;
  unit?: string;
  showPercentage?: boolean;
}

const COLORS = ['#008233', '#00AD1D', '#00E600', '#52c41a'];

// 천단위 쉼표 포맷터
const formatNumber = (value: number) => {
  return value.toLocaleString('ko-KR');
};

// 커스텀 툴팁
const CustomTooltip = ({ active, payload, label, unit = 'TJ', showPercentage = true, bars }: any) => {
  if (active && payload && payload.length) {
    // Calculate total
    const total = payload.reduce((sum: number, item: any) => sum + (item.value || 0), 0);
    
    return (
      <div className="bg-white/95 backdrop-blur-md border border-neutral-200 rounded-xl shadow-xl p-3 min-w-[200px]" style={{ zIndex: 9999, position: 'relative' }}>
        <p className="text-xs font-semibold text-neutral-900 mb-2 pb-1.5 border-b border-neutral-200">{label}</p>
        <div className="space-y-1.5">
          {payload.map((item: any, index: number) => {
            const percentage = total > 0 ? ((item.value / total) * 100).toFixed(1) : '0.0';
            
            // Find bar info for color
            const barInfo = bars?.find((b: any) => b.dataKey === item.dataKey);
            const actualColor = barInfo?.color || item.color || item.fill;

            return (
              <div key={index} className="flex items-start gap-2 p-1.5 rounded-lg hover:bg-neutral-50 transition-colors">
                <div 
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0 mt-0.5 shadow-sm" 
                  style={{ backgroundColor: actualColor }}
                />
                <div className="flex flex-col flex-1">
                  <span className="text-xs font-medium text-neutral-600">{item.name || item.dataKey}</span>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    {showPercentage && (
                      <span className="text-sm font-bold text-neutral-900">{percentage}%</span>
                    )}
                    <span className={`text-xs ${showPercentage ? 'text-neutral-500' : 'text-sm font-bold text-neutral-900'}`}>
                      {showPercentage ? `(${formatNumber(item.value)} ${unit})` : `${formatNumber(item.value)}${unit}`}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {showPercentage && (
          <div className="mt-2 pt-2 border-t border-neutral-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-neutral-600">총합</span>
              <span className="text-sm font-bold text-neutral-900">{formatNumber(total)} {unit}</span>
            </div>
          </div>
        )}
      </div>
    );
  }
  return null;
};

export function BarChart({ data, bars, height = 300, xAxisKey = 'name', stacked = false, unit = 'TJ', showPercentage = true }: BarChartProps) {
  // 커스텀 범례 - bars 정보를 활용
  const renderCustomLegend = ({ payload }: any) => {
    return (
      <div className="flex items-center justify-center gap-6 mt-5">
        {payload.map((entry: any, index: number) => {
          // dataKey로 원본 bar 정보 찾기
          const barInfo = bars.find(b => b.dataKey === entry.dataKey);
          const actualColor = barInfo?.color || COLORS[index % COLORS.length];
          
          return (
            <div key={`legend-${index}`} className="flex items-center gap-2">
              <div 
                className="w-2 h-2 rounded-full shadow-sm"
                style={{ 
                  background: actualColor
                }}
              />
              <span className="text-sm font-medium text-neutral-700">{entry.value}</span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsBarChart 
        data={data} 
        margin={{ top: 10, right: 30, left: 20, bottom: 10 }}
        barGap={stacked ? 0 : 8}
        barCategoryGap={stacked ? '10%' : '20%'}
      >
        <defs>
          {bars.map((bar, index) => (
            <linearGradient key={`gradient-${index}`} id={`gradient-${bar.dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={bar.color || COLORS[index % COLORS.length]} stopOpacity={0.95} />
              <stop offset="100%" stopColor={bar.color || COLORS[index % COLORS.length]} stopOpacity={0.75} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid 
          strokeDasharray="3 3" 
          stroke="#f0f0f0" 
          vertical={false}
          opacity={0.5}
        />
        <XAxis
          dataKey={xAxisKey}
          tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 500 }}
          stroke="#e5e7eb"
          tickLine={false}
          axisLine={{ strokeWidth: 1.5 }}
        />
        <YAxis 
          tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 500 }} 
          stroke="#e5e7eb"
          tickLine={false}
          axisLine={{ strokeWidth: 1.5 }}
          tickFormatter={formatNumber}
        />
        <Tooltip 
          content={(props) => <CustomTooltip {...props} unit={unit} showPercentage={showPercentage} bars={bars} />} 
          cursor={{ fill: 'rgba(0, 173, 29, 0.05)' }} 
        />
        <Legend 
          content={renderCustomLegend}
          payload={bars.map((bar, index) => ({
            value: bar.name,
            type: 'square',
            color: bar.color || COLORS[index % COLORS.length],
            dataKey: bar.dataKey
          }))}
        />
        {bars.map((bar, index) => (
          <Bar
            key={bar.dataKey}
            dataKey={bar.dataKey}
            name={bar.name}
            fill={`url(#gradient-${bar.dataKey})`}
            stackId={stacked ? 'stack' : undefined}
            radius={stacked ? (index === bars.length - 1 ? [6, 6, 0, 0] : [0, 0, 0, 0]) : [6, 6, 0, 0]}
            animationDuration={800}
            animationBegin={index * 100}
          />
        ))}
      </RechartsBarChart>
    </ResponsiveContainer>
  );
}