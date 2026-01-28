import React from 'react';
import { KPICard } from '../shared/KPICard';
import { LineChart } from '../charts/LineChart';
import { BarChart } from '../charts/BarChart';
import { FilterBar } from '../shared/FilterBar';
import { ExternalLink, TrendingUp, TrendingDown, DollarSign, Sun, Wind, Thermometer, Zap, BarChart3 } from 'lucide-react';
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export function RawMaterialScreen() {
  const exchangeRateData = [
    { month: '1월', 환율: 1320, 전력단가: 110.2, 가스단가: 26.3 },
    { month: '2월', 환율: 1325, 전력단가: 110.5, 가스단가: 26.5 },
    { month: '3월', 환율: 1328, 전력단가: 110.8, 가스단가: 26.7 },
    { month: '4월', 환율: 1332, 전력단가: 111.1, 가스단가: 27.0 },
    { month: '5월', 환율: 1335, 전력단가: 111.4, 가스단가: 27.3 },
    { month: '6월', 환율: 1338, 전력단가: 111.7, 가스단가: 27.6 },
    { month: '7월', 환율: 1340, 전력단가: 112.0, 가스단가: 27.9 },
    { month: '8월', 환율: 1337, 전력단가: 111.8, 가스단가: 27.7 },
    { month: '9월', 환율: 1339, 전력단가: 111.9, 가스단가: 27.8 },
    { month: '10월', 환율: 1341, 전력단가: 112.2, 가스단가: 28.2 },
    { month: '11월', 환율: 1342, 전력단가: 112.3, 가스단가: 28.4 },
    { month: '12월', 환율: 1343, 전력단가: 112.4, 가스단가: 28.5 },
  ];

  const renewableEnergyData = [
    { month: '1월', 태양광: 1850, 풍력: 920 },
    { month: '2월', 태양광: 1920, 풍력: 950 },
    { month: '3월', 태양광: 2100, 풍력: 1020 },
    { month: '4월', 태양광: 2280, 풍력: 1100 },
    { month: '5월', 태양광: 2450, 풍력: 1180 },
    { month: '6월', 태양광: 2520, 풍력: 1220 },
    { month: '7월', 태양광: 2480, 풍력: 1200 },
    { month: '8월', 태양광: 2400, 풍력: 1160 },
    { month: '9월', 태양광: 2250, 풍력: 1080 },
    { month: '10월', 태양광: 2050, 풍력: 980 },
    { month: '11월', 태양광: 1880, 풍력: 900 },
    { month: '12월', 태양광: 1780, 풍력: 850 },
  ];

  const rawMaterialImpactData = [
    { name: '천연가스', 영향도: 8.5 },
    { name: '환율', 영향도: 5.2 },
    { name: '전력단가', 영향도: 3.2 },
    { name: '원유WTI', 영향도: -1.2 },
    { name: '유연탄', 영향도: 2.3 },
  ];

  const commodities = [
    { name: '유연탄', unit: '$/톤', price: '$148.50', change: '+2.3%', isPositive: true },
    { name: '원유 WTI', unit: '$/배럴', price: '$82.45', change: '-1.2%', isPositive: false },
    { name: '천연가스', unit: '$/MMBtu', price: '$3.28', change: '+5.8%', isPositive: true },
    { name: '환율', unit: '원/USD', price: '₩1,342.50', change: '+0.8%', isPositive: true },
  ];

  const renderCustomLegend = ({ payload }: any) => {
    return (
      <div className="flex items-center justify-center gap-6 mt-5">
        {payload.map((entry: any, index: number) => (
          <div key={`legend-${index}`} className="flex items-center gap-2">
            <div 
              className="w-2 h-2 rounded-full shadow-sm"
              style={{ backgroundColor: entry.color }} 
            />
            <span className="text-sm font-medium text-neutral-700">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="p-8 bg-gradient-to-br from-neutral-50 via-white to-neutral-50 relative">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl shadow-lg">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">주요 원자재 시세 & 외부 지표</h2>
            <p className="text-sm text-neutral-600 mt-0.5">에너지 비용에 영향을 미치는 외부 요인 모니터링</p>
          </div>
        </div>
      </div>

      <FilterBar
        filters={[
          { label: '기간', options: ['실시간', '일간', '주간', '월간', '연간'] },
          { label: '지표', options: ['전체', '원자재', '환율', '전력단가', '기상'] },
        ]}
      />

      {/* Raw Material Prices */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">원자재 시세</h3>
        <div className="grid grid-cols-4 gap-4">
          {commodities.map((item, idx) => (
            <div key={idx} className="group bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-neutral-600">{item.name} <span className="text-neutral-400">({item.unit})</span></span>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-emerald-600 transition-colors cursor-pointer" />
              </div>
              <div className="text-2xl font-bold text-neutral-900 mb-2">{item.price}</div>
              <div className={`flex items-center gap-1.5 text-sm font-semibold ${item.isPositive ? 'text-red-600' : 'text-blue-600'}`}>
                {item.isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                <span>{item.change}</span>
                <span className="text-xs font-normal text-neutral-500">(vs 전일)</span>
              </div>

            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Exchange Rate & Energy Price */}
        <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-5">
            <Zap className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-semibold text-neutral-900">전력/도시가스 단가</h3>
          </div>
          <div className="space-y-3 mb-5">
            {[
              { label: '산업용(을) 고압A 전력단가', value: '₩112.4/kWh', change: '+2.1%', isPositive: true },
              { label: '도시가스 단가', value: '₩28.5/MJ', change: '+8.5%', isPositive: true },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between px-4 py-7 bg-gradient-to-r from-neutral-50 to-white rounded-xl border border-neutral-200 hover:shadow-md transition-all">
                <div>
                  <div className="text-xs text-neutral-600 mb-1">{item.label}</div>
                  <div className="text-lg font-bold text-neutral-900">{item.value}</div>
                </div>
                <div className={`flex items-center gap-1 text-sm font-semibold ${item.isPositive ? 'text-red-600' : 'text-blue-600'}`}>
                  {item.isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {item.change}
                </div>
              </div>
            ))}
          </div>
          <LineChart
            data={[
              { month: '1월', 전력단가: 118.5, 가스단가: 32.4 },
              { month: '2월', 전력단가: 116.2, 가스단가: 31.8 },
              { month: '3월', 전력단가: 112.8, 가스단가: 29.5 },
              { month: '4월', 전력단가: 108.5, 가스단가: 26.2 },
              { month: '5월', 전력단가: 110.2, 가스단가: 25.8 },
              { month: '6월', 전력단가: 125.4, 가스단가: 26.5 },
              { month: '7월', 전력단가: 138.6, 가스단가: 27.2 },
              { month: '8월', 전력단가: 142.3, 가스단가: 27.5 },
              { month: '9월', 전력단가: 128.9, 가스단가: 28.1 },
              { month: '10월', 전력단가: 115.4, 가스단가: 29.8 },
              { month: '11월', 전력단가: 114.2, 가스단가: 30.5 },
              { month: '12월', 전력단가: 112.4, 가스단가: 28.5 },
            ]}
            lines={[
              { dataKey: '전력단가', name: '전력단가 (원/kWh)', color: '#4A9B6E' },
              { dataKey: '가스단가', name: '가스단가 (원/MJ)', color: '#6BAA8E' },
            ]}
            xAxisKey="month"
            height={200}
          />
        </div>

        {/* Renewable Energy */}
        <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-5">
            <Sun className="w-5 h-5 text-amber-600" />
            <h3 className="text-lg font-semibold text-neutral-900">재생에너지 도입 현황</h3>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-5">
            {[
              { label: '태양광 발전량', value: '2,456 MWh', desc: '이번 달 누적', icon: Sun, color: 'amber' },
              { label: '풍력 발전량', value: '1,234 MWh', desc: '이번 달 누적', icon: Wind, color: 'cyan' },
              { label: 'REC 구매', value: '5,678 REC', desc: '이번 달', icon: TrendingUp, color: 'emerald' },
              { label: '비용 절감', value: '8.7억원', desc: '누적', icon: DollarSign, color: 'green' },
            ].map((item, idx) => (
              <div key={idx} className={`p-4 bg-gradient-to-br from-${item.color}-50 to-${item.color}-100/50 rounded-xl border border-${item.color}-200/50 hover:shadow-md transition-all`}>
                <div className="flex items-center gap-2 mb-2">
                  <item.icon className={`w-4 h-4 text-${item.color}-600`} />
                  <div className="text-xs text-neutral-700 font-medium">{item.label}</div>
                </div>
                <div className="text-lg font-bold text-neutral-900 mb-1">{item.value}</div>
                <div className="text-xs text-neutral-500">{item.desc}</div>
              </div>
            ))}
          </div>
          <BarChart
            data={renewableEnergyData}
            bars={[
              { dataKey: '태양광', name: '태양광', color: '#f59e0b' },
              { dataKey: '풍력', name: '풍력', color: '#06b6d4' },
            ]}
            xAxisKey="month"
            height={200}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Weather Data */}
        <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-5 h-[34px]">
            <div className="flex items-center gap-2">
              <Thermometer className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-neutral-900">기상 데이터 (온도/습도)</h3>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-50 border border-orange-100 rounded-lg shadow-sm">
              <Sun className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-medium text-neutral-600">폭염일수(년)</span>
              <span className="text-sm font-bold text-orange-600">12일</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { name: 'HD현대중공업', temp: '-2.5°C', humidity: '45%' },
              { name: 'HD한국조선해양', temp: '0.8°C', humidity: '52%' },
              { name: 'HD현대삼호', temp: '1.2°C', humidity: '48%' },
            ].map((item, idx) => (
              <div key={idx} className="h-[120px] p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200/50 text-center hover:shadow-md transition-all flex flex-col justify-center">
                <div className="text-xs text-neutral-600 mb-2">{item.name}</div>
                <div className="text-xl font-bold text-blue-600 mb-1">{item.temp}</div>
                <div className="text-xs text-neutral-500">습도 {item.humidity}</div>
              </div>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart
              data={[
                { day: '월', 온도: -3.2 },
                { day: '화', 온도: -2.8 },
                { day: '수', 온도: -1.5 },
                { day: '목', 온도: -0.8 },
                { day: '금', 온도: 0.2 },
                { day: '토', 온도: 1.5 },
                { day: '일', 온도: 2.1 },
              ]}
              margin={{ top: 10, right: 30, left: 20, bottom: 10 }}
            >
              <defs>
                <linearGradient id="gradTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.5} vertical={false} />
              <XAxis 
                dataKey="day" 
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
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip 
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white/95 backdrop-blur-md border border-neutral-200 rounded-xl shadow-xl p-3 min-w-[150px]">
                        <p className="text-xs font-semibold text-neutral-900 mb-2 pb-1.5 border-b border-neutral-200">{label}</p>
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full bg-blue-600 shadow-sm" />
                          <span className="text-xs font-medium text-neutral-600">평균 온도</span>
                          <span className="text-sm font-bold text-neutral-900 ml-auto">{payload[0].value}°C</span>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
                cursor={{ stroke: '#d1d5db', strokeWidth: 1, strokeDasharray: '5 5' }}
              />
              <Legend 
                content={renderCustomLegend}
              />
              <Line 
                type="monotone" 
                dataKey="온도" 
                name="평균 온도 (°C)" 
                stroke="#2563eb" 
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2, fill: 'white', stroke: '#2563eb' }}
                activeDot={{ r: 6, strokeWidth: 2, fill: '#2563eb', stroke: 'white' }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Impact Analysis */}
        <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-5 h-[34px]">
            <BarChart3 className="w-5 h-5 text-amber-600" />
            <h3 className="text-lg font-semibold text-neutral-900">원자재 가격 영향도 분석</h3>
          </div>
          <div className="h-[120px] mb-5 px-5 py-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200/50 flex flex-col justify-center">
            <div className="text-xs font-semibold text-neutral-700 mb-2">주요 영향 요인</div>
            <ul className="text-xs text-neutral-700 space-y-1">
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5">•</span>
                <span>천연가스 5.8%↑ → 가스비 <strong className="text-red-600">8.5%↑</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5">•</span>
                <span>환율 0.8%↑ → 수입가 증가</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5">•</span>
                <span>전력 2.1%↑ → 비용 <strong className="text-red-600">3.2억↑</strong></span>
              </li>
            </ul>
          </div>
          <BarChart
            data={rawMaterialImpactData}
            bars={[{ dataKey: '영향도', name: '비용 영향도 (%)', color: '#00AD1D' }]}
            xAxisKey="name"
            height={200}
            unit="%"
            showPercentage={false}
          />
        </div>
      </div>
    </div>
  );
}