import React from 'react';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface EnergyCostTrendChartProps {
  data: any[];
  height?: number;
  selectedCompany?: string;
}

export function EnergyCostTrendChart({ data, height = 350, selectedCompany = '전체 계열사' }: EnergyCostTrendChartProps) {
  // Brand Colors matching reference
  const COLORS = {
    HHI: '#00AD1D',  // HD현대중공업 (Light Green) - Top
    KSOE: '#008233', // HD한국조선해양 (Dark Green) - Middle
    HSHI: '#003087', // HD현대삼호 (Blue) - Bottom
    COST: '#3B82F6', // Blue-500 for Cost (Updated from Dark Gray)
  };

  // Determine which items to show in legend based on selectedCompany
  const getLegendPayload = () => {
    const allItems = [
      { value: 'HD현대중공업', type: 'rect', color: COLORS.HHI, id: 'hhi' },
      { value: 'HD한국조선해양', type: 'rect', color: COLORS.KSOE, id: 'ksoe' },
      { value: 'HD현대삼호', type: 'rect', color: COLORS.HSHI, id: 'hshi' },
    ];

    let filteredItems = allItems;
    if (selectedCompany !== '전체 계열사') {
      filteredItems = allItems.filter(item => item.value === selectedCompany);
    }

    // Always include Cost line
    return [
      ...filteredItems,
      { value: '총 비용', type: 'line', color: COLORS.COST, id: 'cost' }
    ];
  };

  // Custom Legend matching reference style (Square with gradient)
  const renderCustomLegend = ({ payload }: any) => {
    return (
      <div className="flex items-center justify-center gap-6 mt-4">
        {payload.map((entry: any, index: number) => {
          // If it's the Line (Cost), keep it distinguishable but style consistently
          if (entry.type === 'line') {
            return (
              <div key={`legend-${index}`} className="flex items-center gap-2">
                <div 
                  className="w-4 h-1 rounded-full"
                  style={{ backgroundColor: entry.color }} 
                />
                <span className="text-xs font-medium text-neutral-600">{entry.value}</span>
              </div>
            );
          }

          // For Bars, use the square gradient style from reference
          return (
            <div key={`legend-${index}`} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-sm shadow-sm"
                style={{ 
                  background: `linear-gradient(135deg, ${entry.color} 0%, ${entry.color}dd 100%)` 
                }}
              />
              <span className="text-xs font-medium text-neutral-600">{entry.value}</span>
            </div>
          );
        })}
      </div>
    );
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const usageData = payload.filter((p: any) => p.dataKey !== 'totalCost');
      const costData = payload.find((p: any) => p.dataKey === 'totalCost');
      
      const totalUsage = usageData.reduce((sum: number, item: any) => sum + (item.value || 0), 0);

      // Helper to get color by name since payload color might be gradient URL
      const getColor = (name: string) => {
        switch (name) {
          case 'HD현대중공업': return COLORS.HHI;
          case 'HD한국조선해양': return COLORS.KSOE;
          case 'HD현대삼호': return COLORS.HSHI;
          case '총 비용': return COLORS.COST;
          default: return '#ccc';
        }
      };
      
      return (
        <div className="bg-white/95 backdrop-blur-md border border-neutral-200 rounded-xl shadow-xl p-3 min-w-[200px]" style={{ zIndex: 9999 }}>
          <p className="text-xs font-semibold text-neutral-900 mb-2 pb-1.5 border-b border-neutral-200">{label}</p>
          
          <div className="space-y-1">
            {/* Display Top to Bottom: HHI -> KSOE -> HSHI */}
            {[...usageData].reverse().map((entry: any, index: number) => {
               // If filtered to a specific company, usageData might only contain that company or 0 values for others
               // We should hide 0 value entries if a specific company is selected
               if (selectedCompany !== '전체 계열사' && entry.name !== selectedCompany) return null;

               const percentage = totalUsage > 0 ? ((entry.value / totalUsage) * 100).toFixed(1) : '0.0';
               const color = getColor(entry.name);
               
               return (
                <div key={index} className="flex items-start gap-2 p-1.5 rounded-lg hover:bg-neutral-50 transition-colors">
                  <div 
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0 mt-0.5 shadow-sm" 
                    style={{ backgroundColor: color }} 
                  />
                  <div className="flex flex-col flex-1">
                    <span className="text-xs font-medium text-neutral-600">{entry.name}</span>
                    <div className="flex items-baseline gap-1.5">
                       <span className="text-sm font-bold text-neutral-900">{percentage}%</span>
                       <span className="text-xs text-neutral-500">({entry.value.toLocaleString()} TJ)</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {costData && (
            <div className="mt-2 pt-2 border-t border-neutral-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-neutral-600">총 에너지 비용</span>
                <span className="text-sm font-bold text-neutral-900">{costData.value} 억원</span>
              </div>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart 
        data={data} 
        margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
      >
        <defs>
          {/* Reference Gradients: 0.95 -> 0.75 Opacity */}
          
          {/* HHI: Top */}
          <linearGradient id="grad_HHI" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={COLORS.HHI} stopOpacity={0.95} />
            <stop offset="100%" stopColor={COLORS.HHI} stopOpacity={0.75} />
          </linearGradient>
          
          {/* KSOE: Middle */}
          <linearGradient id="grad_KSOE" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={COLORS.KSOE} stopOpacity={0.95} />
            <stop offset="100%" stopColor={COLORS.KSOE} stopOpacity={0.75} />
          </linearGradient>
          
          {/* HSHI: Bottom */}
          <linearGradient id="grad_HSHI" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={COLORS.HSHI} stopOpacity={0.95} />
            <stop offset="100%" stopColor={COLORS.HSHI} stopOpacity={0.75} />
          </linearGradient>

          <filter id="lineShadow" x="-50%" y="-50%" width="200%" height="200%">
             <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="rgba(59, 130, 246, 0.3)" />
          </filter>
        </defs>

        <CartesianGrid 
          strokeDasharray="3 3" 
          stroke="#f0f0f0" 
          vertical={false}
          opacity={0.5} 
        />
        
        <XAxis 
          dataKey="name" 
          tick={{ fill: '#737373', fontSize: 12 }}
          stroke="#e5e5e5"
          axisLine={{ stroke: '#e5e5e5', strokeWidth: 1 }}
          tickLine={false}
          dy={10}
        />
        
        {/* Left Axis: Usage */}
        <YAxis 
          yAxisId="left"
          tick={{ fill: '#737373', fontSize: 11 }}
          stroke="#e5e5e5"
          axisLine={{ stroke: '#e5e5e5', strokeWidth: 1 }}
          tickLine={false}
          tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
          label={{ value: '사용량 (TJ)', angle: -90, position: 'insideLeft', style: { fill: '#9ca3af', fontSize: 11 } }}
        />
        
        {/* Right Axis: Cost */}
        <YAxis 
          yAxisId="right"
          orientation="right"
          tick={{ fill: '#737373', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          label={{ value: '비용 (억원)', angle: 90, position: 'insideRight', style: { fill: '#9ca3af', fontSize: 11 } }}
        />

        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0, 173, 29, 0.05)' }} />
        
        <Legend 
          content={renderCustomLegend}
          verticalAlign="bottom"
          height={36}
          payload={getLegendPayload()}
        />

        {/* Stacked Bars - Order from Bottom to Top */}
        {/* Conditionally render or render all but data handles 0s. 
            However, we still need all bars present in the JSX for Recharts to handle the 'stack' correctly if switching back to 'All'.
            Data is already filtered to 0 for non-selected companies, so they won't show.
        */}
        
        {/* 1. Bottom: HD현대삼호 (Blue) */}
        <Bar 
          yAxisId="left" 
          dataKey="HD현대삼호" 
          stackId="a" 
          fill="url(#grad_HSHI)" 
          radius={[0, 0, 0, 0]}
          animationDuration={800}
          barSize={56}
        />
        
        {/* 2. Middle: HD한국조선해양 (Dark Green) */}
        <Bar 
          yAxisId="left" 
          dataKey="HD한국조선해양" 
          stackId="a" 
          fill="url(#grad_KSOE)" 
          radius={[0, 0, 0, 0]}
          animationDuration={800}
          animationBegin={100}
          barSize={56}
        />
        
        {/* 3. Top: HD현대중공업 (Light Green) */}
        <Bar 
          yAxisId="left" 
          dataKey="HD현대중공업" 
          stackId="a" 
          fill="url(#grad_HHI)" 
          radius={[6, 6, 0, 0]} // Only top bar has radius
          animationDuration={800}
          animationBegin={200}
          barSize={56}
        />

        {/* Line for Cost */}
        <Line 
          yAxisId="right"
          type="monotone" 
          dataKey="totalCost" 
          name="총 비용"
          stroke={COLORS.COST}
          strokeWidth={3}
          filter="url(#lineShadow)"
          dot={{ r: 4, fill: '#fff', stroke: COLORS.COST, strokeWidth: 2 }}
          activeDot={{ r: 7, fill: COLORS.COST, stroke: '#fff', strokeWidth: 3 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}