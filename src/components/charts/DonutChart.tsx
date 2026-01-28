import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, Sector } from 'recharts';

interface BreakdownItem {
  name: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: { 
    name: string; 
    value: number; 
    color?: string;
    breakdown?: BreakdownItem[];
  }[];
  height?: number;
  showLegend?: boolean;
  tooltipOffset?: number;
}

const COLORS = ['#404040', '#737373', '#a3a3a3', '#d4d4d4', '#e5e5e5'];

// Custom active shape renderer for 3D effect
const renderActiveShape = (props: any) => {
  const {
    cx,
    cy,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
  } = props;

  return (
    <g>
      {/* Outer glow effect */}
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 15}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        style={{
          filter: 'drop-shadow(0px 8px 16px rgba(0, 0, 0, 0.15))',
          opacity: 0.3
        }}
      />
      {/* Shadow layer for depth */}
      <Sector
        cx={cx}
        cy={cy + 4}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 12}
        startAngle={startAngle}
        endAngle={endAngle}
        fill="rgba(0, 0, 0, 0.15)"
      />
      {/* Main active sector - elevated */}
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 12}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        style={{
          filter: 'drop-shadow(0px 6px 12px rgba(0, 0, 0, 0.2))',
        }}
      />
      {/* Inner highlight for glossy effect */}
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 12}
        startAngle={startAngle}
        endAngle={endAngle}
        fill="url(#glossGradient)"
        style={{ opacity: 0.4 }}
      />
    </g>
  );
};

// Custom inactive shape renderer with subtle effects
const renderInactiveShape = (props: any) => {
  const {
    cx,
    cy,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
  } = props;

  return (
    <g>
      {/* Subtle shadow */}
      <Sector
        cx={cx}
        cy={cy + 2}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill="rgba(0, 0, 0, 0.08)"
      />
      {/* Main sector */}
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        style={{
          filter: 'drop-shadow(0px 2px 6px rgba(0, 0, 0, 0.08))',
        }}
      />
      {/* Subtle highlight */}
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill="url(#glossGradient)"
        style={{ opacity: 0.25 }}
      />
    </g>
  );
};

// Custom breakdown shape renderer - shows 3 sub-sectors
const renderBreakdownShape = (props: any) => {
  const {
    cx,
    cy,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
    payload,
  } = props;

  if (payload.breakdown && payload.breakdown.length > 0) {
    const angleRange = endAngle - startAngle;
    const breakdownCount = payload.breakdown.length;
    const anglePerBreakdown = angleRange / breakdownCount;
    
    return (
      <g>
        {payload.breakdown.map((item: BreakdownItem, idx: number) => {
          const subStartAngle = startAngle + (anglePerBreakdown * idx);
          const subEndAngle = subStartAngle + anglePerBreakdown;
          
          return (
            <g key={`breakdown-${idx}`}>
              {/* Outer glow */}
              <Sector
                cx={cx}
                cy={cy}
                innerRadius={innerRadius}
                outerRadius={outerRadius + 15}
                startAngle={subStartAngle}
                endAngle={subEndAngle}
                fill={item.color}
                style={{
                  filter: 'drop-shadow(0px 8px 16px rgba(0, 0, 0, 0.15))',
                  opacity: 0.3
                }}
              />
              {/* Shadow for each breakdown sector */}
              <Sector
                cx={cx}
                cy={cy + 4}
                innerRadius={innerRadius}
                outerRadius={outerRadius + 12}
                startAngle={subStartAngle}
                endAngle={subEndAngle}
                fill="rgba(0, 0, 0, 0.15)"
              />
              {/* Main breakdown sector */}
              <Sector
                cx={cx}
                cy={cy}
                innerRadius={innerRadius}
                outerRadius={outerRadius + 12}
                startAngle={subStartAngle}
                endAngle={subEndAngle}
                fill={item.color}
                stroke="#ffffff"
                strokeWidth={2}
                style={{
                  filter: 'drop-shadow(0px 6px 12px rgba(0, 0, 0, 0.2))',
                }}
              />
              {/* Gloss effect */}
              <Sector
                cx={cx}
                cy={cy}
                innerRadius={innerRadius}
                outerRadius={outerRadius + 12}
                startAngle={subStartAngle}
                endAngle={subEndAngle}
                fill="url(#glossGradient)"
                style={{ opacity: 0.4 }}
              />
            </g>
          );
        })}
      </g>
    );
  }

  return renderActiveShape(props);
};

export function DonutChart({ data, height = 300, showLegend = true, tooltipOffset = 300 }: DonutChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | undefined>(undefined);
  const [centerText, setCenterText] = useState<{ title: string; value: string } | null>(null);
  
  // Generate unique ID for this chart instance to avoid gradient conflicts
  const chartId = React.useMemo(() => Math.random().toString(36).substring(7), []);

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
    const item = data[index];
    // 에너지원 이름과 비율을 표시
    setCenterText({
      title: item.name,
      value: `${item.value}%`
    });
  };

  const onPieLeave = () => {
    setActiveIndex(undefined);
    setCenterText(null);
  };

  const onBreakdownHover = (breakdownItem: BreakdownItem) => {
    setCenterText({
      title: breakdownItem.name,
      value: `${breakdownItem.value}%`
    });
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      
      return (
        <div className="bg-white/95 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-4 shadow-2xl min-w-[200px]">
          <div className="font-semibold text-neutral-900 mb-3 text-base">{data.name}</div>
          <div className="text-sm text-neutral-600 mb-1">
            총 사용량: <span className="font-bold text-neutral-900">{data.value}%</span>
          </div>
          {data.breakdown && (
            <>
              <div className="border-t border-neutral-200/50 mt-3 pt-3">
                <div className="text-xs font-semibold text-neutral-500 mb-2">{data.breakdownTitle || '계열사별 상세'}</div>
                {data.breakdown.map((item: BreakdownItem, idx: number) => (
                  <div key={idx} className="flex items-center justify-between gap-6 mt-2.5 p-2 rounded-lg hover:bg-neutral-50 transition-colors">
                    <div className="flex items-center gap-2.5">
                      <div 
                        className="w-2.5 h-2.5 rounded-full shadow-sm flex-shrink-0" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-xs font-medium text-neutral-700 whitespace-nowrap">{item.name}</span>
                    </div>
                    <span className="text-xs font-bold text-neutral-900">{item.value}%</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="relative" style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <defs>
            {/* Enhanced gradient for glossy 3D effect */}
            <linearGradient id="glossGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
              <stop offset="30%" stopColor="#ffffff" stopOpacity={0.3} />
              <stop offset="70%" stopColor="#000000" stopOpacity={0.1} />
              <stop offset="100%" stopColor="#000000" stopOpacity={0.3} />
            </linearGradient>
            {/* Individual color gradients for each data item */}
            {data.map((entry, index) => {
              const color = entry.color || COLORS[index % COLORS.length];
              return (
                <linearGradient 
                  key={`gradient-${index}`} 
                  id={`donutGradient-${chartId}-${index}`} 
                  x1="0%" 
                  y1="0%" 
                  x2="0%" 
                  y2="100%"
                >
                  <stop offset="0%" stopColor={color} stopOpacity={1} />
                  <stop offset="100%" stopColor={color} stopOpacity={0.7} />
                </linearGradient>
              );
            })}
          </defs>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={65}
            outerRadius={105}
            paddingAngle={3}
            dataKey="value"
            onMouseEnter={onPieEnter}
            onMouseLeave={onPieLeave}
            activeIndex={activeIndex}
            activeShape={renderBreakdownShape}
            inactiveShape={renderInactiveShape}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={`url(#donutGradient-${chartId}-${index})`}
                style={{ 
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </Pie>
          <Tooltip 
            content={<CustomTooltip />} 
            wrapperStyle={{ zIndex: 1000, transform: `translateX(${tooltipOffset}px)` }} 
            cursor={false} 
          />
          {showLegend && (
            <Legend
              verticalAlign="bottom"
              height={40}
              layout="horizontal"
              align="center"
              formatter={(value) => <span className="text-sm font-medium text-neutral-700">{value}</span>}
              iconType="circle"
              iconSize={10}
              wrapperStyle={{ paddingTop: '20px' }}
            />
          )}
        </PieChart>
      </ResponsiveContainer>
      
      {/* Center text overlay */}
      {centerText && (
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none transition-all duration-300"
          style={{ marginTop: showLegend ? '-20px' : '0' }}
        >
          <div className="text-xs font-medium text-neutral-500 mb-1">{centerText.title}</div>
          <div className="text-2xl font-bold text-emerald-700">{centerText.value}</div>
        </div>
      )}
    </div>
  );
}