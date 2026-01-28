import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from 'recharts';

interface WaterfallChartProps {
  data: { name: string; value: number; isTotal?: boolean }[];
  height?: number;
}

export function WaterfallChart({ data, height = 300 }: WaterfallChartProps) {
  // Process data for waterfall visualization
  let currentTotal = 0;
  const processedData = data.map((item, index) => {
    // First and last items are typically totals, or explicitly marked
    const isTotal = item.isTotal || index === 0 || index === data.length - 1;
    const value = item.value;
    
    let uv, pv; // uv = visible bar height, pv = invisible placeholder height
    
    if (isTotal) {
      uv = value;
      pv = 0;
      currentTotal = value; // Reset/Set total
    } else {
      // For intermediate steps
      if (value >= 0) {
        pv = currentTotal;
        uv = value;
        currentTotal += value;
      } else {
        // Negative value
        currentTotal += value; // value is negative
        pv = currentTotal;
        uv = Math.abs(value);
      }
    }

    return {
      name: item.name,
      value: uv, // visible height
      placeholder: pv, // transparent bottom stack
      originalValue: value,
      isTotal,
      isPositive: value >= 0
    };
  });

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const dataItem = payload.find((p: any) => p.dataKey === 'value')?.payload;
      if (!dataItem) return null;
      
      const isPositive = dataItem.originalValue >= 0;
      // Tooltip color logic matching the new bars
      const textColorClass = dataItem.isTotal 
        ? 'text-neutral-900' 
        : (isPositive ? 'text-emerald-600' : 'text-blue-500');

      return (
        <div className="bg-white/95 backdrop-blur-md border border-neutral-200 rounded-xl shadow-xl p-3 min-w-[120px]">
          <p className="text-xs font-semibold text-neutral-900 mb-1 pb-1 border-b border-neutral-100">{label}</p>
          <div className="flex items-center justify-between gap-3">
             <span className="text-xs text-neutral-500">{dataItem.isTotal ? '합계' : '변동량'}</span>
             <span className={`text-sm font-bold ${textColorClass}`}>
               {dataItem.originalValue > 0 && !dataItem.isTotal ? '+' : ''}{dataItem.originalValue.toLocaleString()}
             </span>
          </div>
          {!dataItem.isTotal && (
            <div className="mt-1 text-[10px] text-neutral-400 text-right">
              TJ
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart 
        data={processedData} 
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        barSize={56}
      >
        <defs>
          <linearGradient id="startGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#737373" stopOpacity={1}/>
            <stop offset="100%" stopColor="#525252" stopOpacity={1}/>
          </linearGradient>
          <linearGradient id="endGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00AD1D" stopOpacity={1}/>
            <stop offset="100%" stopColor="#008233" stopOpacity={1}/>
          </linearGradient>
          <linearGradient id="positiveGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity={1}/>
            <stop offset="100%" stopColor="#059669" stopOpacity={1}/>
          </linearGradient>
          <linearGradient id="negativeGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity={1}/>
            <stop offset="100%" stopColor="#2563eb" stopOpacity={1}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" vertical={false} opacity={0.5} />
        <XAxis
          dataKey="name"
          tick={{ fill: '#737373', fontSize: 12, fontWeight: 500 }}
          stroke="#e5e5e5"
          tickLine={false}
          axisLine={{ stroke: '#e5e5e5' }}
          interval={0}
        />
        <YAxis 
          tick={{ fill: '#737373', fontSize: 11 }} 
          stroke="#e5e5e5"
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => value >= 1000 ? `${(value/1000).toFixed(0)}k` : value} 
        />
        <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(0,0,0,0.02)'}} />
        
        {/* Transparent placeholder bar to lift the visible bar */}
        <Bar dataKey="placeholder" stackId="a" fill="transparent" isAnimationActive={false} />
        
        {/* Visible bar */}
        <Bar dataKey="value" stackId="a" radius={[4, 4, 4, 4]}>
          {processedData.map((entry, index) => {
            let fillUrl;
            if (index === 0) {
                // First Total (Previous Month): Grey
                fillUrl = 'url(#startGradient)';
            } else if (index === processedData.length - 1) {
                // Last Total (Current Month): Green
                fillUrl = 'url(#endGradient)';
            } else if (entry.isPositive) {
                // Positive Change: Emerald Green (Matching Increase Tab)
                fillUrl = 'url(#positiveGradient)'; 
            } else {
                // Negative Change: Blue (Decrease is good/saving)
                fillUrl = 'url(#negativeGradient)'; 
            }
             
            return <Cell key={`cell-${index}`} fill={fillUrl} stroke="none" />;
          })}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
