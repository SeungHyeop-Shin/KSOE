import React, { useState, useMemo } from 'react';
import { FilterBar } from '../shared/FilterBar';
import { WaterfallChart } from '../charts/WaterfallChart';
import { EnergyCostTrendChart } from '../charts/EnergyCostTrendChart';
import { Bot, TrendingUp, TrendingDown, Zap, Info, BarChart3, Coins, ArrowUpRight } from 'lucide-react';

export function DetailedAnalysisScreen() {
  const [activeTab, setActiveTab] = useState<'increase' | 'decrease'>('increase');
  const [trendPeriod, setTrendPeriod] = useState<'quarterly' | 'yearly'>('quarterly');
  const [selectedCompany, setSelectedCompany] = useState('전체 계열사');

  // Quarterly Data (Existing)
  const quarterlyData = [
    { 
      name: '24.1Q', 
      HD현대중공업: 110000, 
      HD한국조선해양: 75000, 
      HD현대삼호: 55000,
      totalCost: 99
    },
    { 
      name: '24.2Q', 
      HD현대중공업: 115000, 
      HD한국조선해양: 78000, 
      HD현대삼호: 58000,
      totalCost: 106
    },
    { 
      name: '24.3Q', 
      HD현대중공업: 120000, 
      HD한국조선해양: 80000, 
      HD현대삼호: 60000,
      totalCost: 114
    },
    { 
      name: '24.4Q', 
      HD현대중공업: 118000, 
      HD한국조선해양: 82000, 
      HD현대삼호: 62000,
      totalCost: 110
    },
    { 
      name: '25.1Q', 
      HD현대중공업: 125000, 
      HD한국조선해양: 85000, 
      HD현대삼호: 65000,
      totalCost: 121
    },
  ];

  // Yearly Data (2020-2025)
  const yearlyData = [
    { 
      name: '2020', 
      HD현대중공업: 420000, 
      HD한국조선해양: 280000, 
      HD현대삼호: 210000,
      totalCost: 380 
    },
    { 
      name: '2021', 
      HD현대중공업: 435000, 
      HD한국조선해양: 290000, 
      HD현대삼호: 220000,
      totalCost: 410 
    },
    { 
      name: '2022', 
      HD현대중공업: 450000, 
      HD한국조선해양: 305000, 
      HD현대삼호: 230000,
      totalCost: 445 
    },
    { 
      name: '2023', 
      HD현대중공업: 470000, 
      HD한국조선해양: 320000, 
      HD현대삼호: 245000,
      totalCost: 490 
    },
    { 
      name: '2024', 
      HD현대중공업: 463000, 
      HD한국조선해양: 315000, 
      HD현대삼호: 235000,
      totalCost: 520 
    },
    { 
      name: '2025', 
      HD현대중공업: 485000, 
      HD한국조선해양: 335000, 
      HD현대삼호: 255000,
      totalCost: 550 
    },
  ];

  const allCompanies = ['HD현대중공업', 'HD한국조선해양', 'HD현대삼호'];

  // Filter Data based on selected company
  const baseData = trendPeriod === 'yearly' ? yearlyData : quarterlyData;
  const currentChartData = baseData.map(item => {
    if (selectedCompany === '전체 계열사') return item;

    // Create a copy to modify
    const newItem = { ...item };
    
    // Calculate ratio for cost adjustment
    const totalUsage = (item.HD현대중공업 || 0) + (item.HD한국조선해양 || 0) + (item.HD현대삼호 || 0);
    let selectedUsage = 0;

    // Zero out other companies
    allCompanies.forEach(company => {
      if (company !== selectedCompany) {
        // @ts-ignore
        newItem[company] = 0;
      } else {
        // @ts-ignore
        selectedUsage = newItem[company] || 0;
      }
    });

    // Adjust total cost proportionally
    if (totalUsage > 0) {
      newItem.totalCost = Math.round(item.totalCost * (selectedUsage / totalUsage));
    }

    return newItem;
  });

  const waterfallChartData = [
    { name: '전월', value: 120000, isTotal: true },
    { name: '생산량↑', value: 25000 },
    { name: '설비효율↑', value: -15000 },
    { name: '단가상승', value: 12000 },
    { name: '절감활동', value: -8000 },
    { name: '계절요인', value: 5000 },
    { name: '당월', value: 0, isTotal: true }, // Value will be calculated
  ];

  // Calculate total for waterfall
  const startValue = waterfallChartData[0].value;
  let cumulative = startValue;
  for (let i = 1; i < waterfallChartData.length - 1; i++) {
    cumulative += waterfallChartData[i].value;
  }
  waterfallChartData[waterfallChartData.length - 1].value = cumulative;

  // Helper to check if item relates to selected company
  const isRelevantItem = (label: string) => {
    if (selectedCompany === '전체 계열사') return true;
    
    // Check if label contains any company name
    const mentionsCompany = allCompanies.some(company => label.includes(company));
    
    // If it mentions the selected company, keep it
    if (label.includes(selectedCompany)) return true;
    
    // If it mentions OTHER companies, exclude it
    if (mentionsCompany) return false;
    
    // If it mentions NO company (generic), keep it
    return true;
  };

  const handleFilterChange = (index: number, value: string) => {
    if (index === 1) { // Company filter index
      setSelectedCompany(value);
    }
  };

  const filterOptions = useMemo(() => [
    { label: '기간', options: ['2026-01-21', '이번 주', '이번 달', '올해', '사용자 정의'] },
    { label: '회사', options: ['전체 계열사', 'HD현대중공업', 'HD한국조선해양', 'HD현대삼호'] },
    { label: '사업부', options: ['전체 사업부', '조선사업부', '엔진기계사업부', '해양에너지사업부', '특수선사업부'] },
  ], []);

  return (
    <div className="p-8 bg-gradient-to-br from-neutral-50 via-white to-neutral-50 relative">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-gradient-to-br from-purple-600 to-indigo-700 rounded-xl shadow-lg">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">에너지 증감 상세 분석</h2>
            <p className="text-sm text-neutral-600 mt-0.5">계열사별 에너지 증감 요인 분석 및 근본 원인 파악</p>
          </div>
        </div>
      </div>

      <FilterBar
        filters={filterOptions}
        onFilterChange={handleFilterChange}
      />

      {/* Trend Analysis Section */}
      <div className="bg-white/90 backdrop-blur-xl border border-neutral-200/50 rounded-2xl shadow-lg mb-8 overflow-hidden">
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between bg-gradient-to-r from-neutral-50/50 to-white">
          <div>
             <div className="flex items-center gap-2 mb-1">
                <BarChart3 className="w-5 h-5 text-emerald-600" />
                <h3 className="text-lg font-bold text-neutral-900">에너지 사용량 및 비용 추이</h3>
             </div>
             <p className="text-xs text-neutral-500 ml-7">
               {trendPeriod === 'yearly' ? '연간' : '분기별'} 에너지 소비량과 총 비용의 상관관계 분석
               {selectedCompany !== '전체 계열사' && <span className="text-emerald-600 font-medium ml-1">({selectedCompany})</span>}
             </p>
          </div>
          <div className="flex p-1 bg-neutral-100 rounded-lg shadow-inner">
            <button
              onClick={() => setTrendPeriod('quarterly')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-all duration-300 ${
                trendPeriod === 'quarterly'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              분기별
            </button>
            <button
              onClick={() => setTrendPeriod('yearly')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-all duration-300 ${
                trendPeriod === 'yearly'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              연간
            </button>
          </div>
        </div>
        
        <div className="p-6">
          {/* Summary KPIs inline */}
          <div className="grid grid-cols-4 gap-4 mb-6">
             <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-green-50/30 border border-emerald-100">
               <div className="flex items-center gap-2 mb-2 text-emerald-700">
                 <Zap className="w-4 h-4" />
                 <span className="text-xs font-bold uppercase tracking-wider">총 사용량</span>
               </div>
               <div className="text-2xl font-bold text-neutral-900">
                 {selectedCompany === '전체 계열사' ? '275,000' : (275000 / 3).toFixed(0)} <span className="text-sm font-medium text-neutral-500">TJ</span>
               </div>
               <div className="flex items-center gap-1 mt-1 text-xs font-medium text-emerald-600">
                 <ArrowUpRight className="w-3 h-3" />
                 <span>5.2% vs 전분기</span>
               </div>
             </div>
             
             <div className="p-4 rounded-xl bg-gradient-to-br from-sky-50 to-blue-50/30 border border-sky-100">
               <div className="flex items-center gap-2 mb-2 text-sky-700">
                 <Coins className="w-4 h-4" />
                 <span className="text-xs font-bold uppercase tracking-wider">총 비용</span>
               </div>
               <div className="text-2xl font-bold text-neutral-900">
                 {selectedCompany === '전체 계열사' ? '121' : (121 / 3).toFixed(0)} <span className="text-sm font-medium text-neutral-500">억원</span>
               </div>
               <div className="flex items-center gap-1 mt-1 text-xs font-medium text-sky-600">
                 <ArrowUpRight className="w-3 h-3" />
                 <span>10.0% vs 전분기</span>
               </div>
             </div>

             {/* New AI Insight Card */}
             <div className="col-span-2 p-0 rounded-xl bg-white border border-neutral-100 shadow-sm flex overflow-hidden group hover:shadow-md transition-shadow">
                <div className="w-1.5 bg-gradient-to-b from-indigo-500 to-purple-600"></div>
                <div className="flex-1 p-4 flex items-center justify-between">
                  <div className="flex items-start gap-4">
                     <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-xs text-neutral-400 font-medium">Updated 5m ago</span>
                        </div>
                        <div className="text-sm text-neutral-700 leading-relaxed">
                          에너지 사용량은 <span className="font-semibold text-neutral-900">5.2%</span> 늘었으나, 비용은 <span className="text-slate-700 font-bold bg-slate-100 px-1 rounded">10.0% 급증</span>했습니다.
                          <div className="text-xs text-neutral-500 mt-1 flex items-center gap-1">
                            <Info className="w-3 h-3" />
                            LNG 단가 상승이 주 원인으로 분석됩니다.
                          </div>
                        </div>
                     </div>
                  </div>
                  
                  <div className="flex items-center gap-6 pl-6 border-l border-neutral-100/80 border-dashed">
                     <div className="text-right group-hover:translate-x-[-2px] transition-transform">
                        <div className="text-[11px] font-semibold text-neutral-400 mb-0.5">비용 효율성</div>
                        <div className="text-xl font-bold text-neutral-900 tracking-tight">440</div>
                        <div className="text-[10px] text-neutral-500 font-medium">천원 / TJ</div>
                     </div>
                     <div className="h-10 w-10 rounded-full bg-neutral-50 flex items-center justify-center border border-neutral-100 shadow-inner">
                        <ArrowUpRight className="w-5 h-5 text-slate-400" />
                     </div>
                  </div>
                </div>
             </div>
          </div>

          <EnergyCostTrendChart data={currentChartData} height={320} selectedCompany={selectedCompany} />
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl shadow-lg mb-6 overflow-hidden">
        <div className="flex border-b border-neutral-200/50">
          <button
            onClick={() => setActiveTab('increase')}
            className={`flex-1 px-6 py-4 font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
              activeTab === 'increase'
                ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg'
                : 'bg-neutral-50/50 text-neutral-600 hover:bg-neutral-100'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            증가 요인
          </button>
          <button
            onClick={() => setActiveTab('decrease')}
            className={`flex-1 px-6 py-4 font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
              activeTab === 'decrease'
                ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg'
                : 'bg-neutral-50/50 text-neutral-600 hover:bg-neutral-100'
            }`}
          >
            <TrendingDown className="w-5 h-5" />
            감소 요인
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'increase' ? (
            <div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-neutral-900 mb-5">에너지 사용량 증가 요인</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      title: '생산량 증가',
                      items: [
                        { label: 'HD현대중공업 선박 생산', value: '+12.4%' },
                        { label: 'HD한국조선해양 탱커 생산', value: '+8.7%' },
                        { label: 'HD현대삼호 PLANT', value: '+5.2%' },
                      ],
                      total: '+45,678 TJ',
                      gradient: 'from-emerald-50 to-green-50',
                      border: 'border-emerald-200/50'
                    },
                    {
                      title: '추가 물량 및 긴급 작업',
                      items: [
                        { label: '신규 수주 긴급 투입', value: '+6.8%' },
                        { label: '수리 및 개조 작업', value: '+3.5%' },
                        { label: '특수 프로젝트', value: '+2.1%' },
                      ],
                      total: '+18,234 TJ',
                      gradient: 'from-green-50 to-lime-50',
                      border: 'border-green-200/50'
                    },
                    {
                      title: 'OT (초과근무) 작업',
                      items: [
                        { label: '야간 작업 시간', value: '+145 시간' },
                        { label: '주말 작업 시간', value: '+88 시간' },
                        { label: '조명/공조 추가 가동', value: '+32%' },
                      ],
                      total: '+12,456 TJ',
                      gradient: 'from-lime-50 to-emerald-50',
                      border: 'border-lime-200/50'
                    },
                    {
                      title: '크레인/TP 등 대형장비 가동',
                      items: [
                        { label: '크레인 가동 시간', value: '+234 시간' },
                        { label: 'T/P 이동 작업', value: '+156 회' },
                        { label: '피크전력 발생', value: '+18%' },
                      ],
                      total: '+28,945 TJ',
                      gradient: 'from-teal-50 to-emerald-50',
                      border: 'border-teal-200/50'
                    },
                  ]
                  .map(item => ({
                    ...item,
                    items: item.items.filter(subItem => isRelevantItem(subItem.label))
                  }))
                  .filter(item => item.items.length > 0)
                  .map((item, idx) => (
                    <div key={idx} className={`p-5 bg-gradient-to-br ${item.gradient} rounded-xl border ${item.border} shadow-sm hover:shadow-md transition-all`}>
                      <div className="text-sm font-semibold text-neutral-900 mb-3">{item.title}</div>
                      <div className="space-y-2.5">
                        {item.items.map((detail, i) => (
                          <div key={i} className="flex justify-between text-sm">
                            <span className="text-neutral-600">{detail.label}</span>
                            <span className="font-semibold text-emerald-700">{detail.value}</span>
                          </div>
                        ))}
                        <div className="pt-3 border-t border-neutral-300/50 flex justify-between text-sm font-semibold">
                          <span className="text-neutral-900">에너지 영향</span>
                          <span className="text-emerald-700">{item.total}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-5">비용 증가 요인</h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    {
                      title: '환율 변동',
                      items: [
                        { label: 'USD/KRW', value: '+0.8%' },
                        { label: '수입 에너지원 영향', value: '+2.3억원' },
                      ],
                    },
                    {
                      title: '단가 상승',
                      items: [
                        { label: '전력 단가', value: '+2.1%' },
                        { label: '도시가스 단가', value: '+8.5%' },
                        { label: '유류 단가', value: '+3.2%' },
                      ],
                    },
                    {
                      title: '원자재 가격',
                      items: [
                        { label: '천연가스', value: '+5.8%' },
                        { label: '원유 WTI', value: '-1.2%' },
                        { label: '유연탄', value: '+2.3%' },
                      ],
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl border border-yellow-200/50 shadow-sm hover:shadow-md transition-all">
                      <div className="text-sm font-semibold text-neutral-900 mb-3">{item.title}</div>
                      <div className="space-y-2">
                        {item.items.map((detail, i) => (
                          <div key={i} className="flex justify-between text-xs">
                            <span className="text-neutral-600">{detail.label}</span>
                            <span className="font-semibold text-amber-700">{detail.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-neutral-900 mb-5">에너지 사용량 감소 요인</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      title: '작업 중지 및 대기',
                      items: [
                        { label: '계획 정비 기간', value: '-8.4%' },
                        { label: '자재 대기', value: '-3.2%' },
                        { label: '승인 대기', value: '-1.5%' },
                      ],
                      total: '-15,234 TJ',
                      gradient: 'from-sky-50 to-blue-50',
                      border: 'border-sky-200/50'
                    },
                    {
                      title: '공정 축소 및 조정',
                      items: [
                        { label: '도장 공정 최적화', value: '-5.6%' },
                        { label: '열처리 공정 감소', value: '-4.2%' },
                        { label: '보일러 가동 감소', value: '-3.8%' },
                      ],
                      total: '-22,456 TJ',
                      gradient: 'from-blue-50 to-indigo-50',
                      border: 'border-blue-200/50'
                    },
                    {
                      title: '설비 정지 및 효율화',
                      items: [
                        { label: '노후 설비 교체', value: '-6.8%' },
                        { label: 'LED 조명 전환', value: '-2.3%' },
                        { label: '고효율 모터 교체', value: '-1.9%' },
                      ],
                      total: '-18,678 TJ',
                      gradient: 'from-indigo-50 to-violet-50',
                      border: 'border-indigo-200/50'
                    },
                    {
                      title: '계절적 요인',
                      items: [
                        { label: '난방 수요 감소', value: '-12.4%' },
                        { label: '온도 상승 효과', value: '-4.5%' },
                        { label: '일조시간 증가', value: '-1.2%' },
                      ],
                      total: '-9,234 TJ',
                      gradient: 'from-cyan-50 to-sky-50',
                      border: 'border-cyan-200/50'
                    },
                  ]
                  .map(item => ({
                    ...item,
                    items: item.items.filter(subItem => isRelevantItem(subItem.label))
                  }))
                  .filter(item => item.items.length > 0)
                  .map((item, idx) => (
                    <div key={idx} className={`p-5 bg-gradient-to-br ${item.gradient} rounded-xl border ${item.border} shadow-sm hover:shadow-md transition-all`}>
                      <div className="text-sm font-semibold text-neutral-900 mb-3">{item.title}</div>
                      <div className="space-y-2.5">
                        {item.items.map((detail, i) => (
                          <div key={i} className="flex justify-between text-sm">
                            <span className="text-neutral-600">{detail.label}</span>
                            <span className="font-semibold text-sky-700">{detail.value}</span>
                          </div>
                        ))}
                        <div className="pt-3 border-t border-neutral-300/50 flex justify-between text-sm font-semibold">
                          <span className="text-neutral-900">에너지 영향</span>
                          <span className="text-sky-700">{item.total}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-5">비용 감소 요인</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      title: '재생에너지 도입',
                      items: [
                        { label: '태양광 발전', value: '-4.2억원' },
                        { label: '풍력 발전', value: '-2.1억원' },
                        { label: 'REC 거래 수익', value: '-2.4억원' },
                      ],
                    },
                    {
                      title: '에너지 절감 활동',
                      items: [
                        { label: '피크 관리', value: '-3.8억원' },
                        { label: '설비 효율화', value: '-2.5억원' },
                        { label: '폐열 회수', value: '-1.8억원' },
                      ],
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="p-5 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl border border-yellow-200/50 shadow-sm hover:shadow-md transition-all">
                      <div className="text-sm font-semibold text-neutral-900 mb-3">{item.title}</div>
                      <div className="space-y-2.5">
                        {item.items.map((detail, i) => (
                          <div key={i} className="flex justify-between text-sm">
                            <span className="text-neutral-600">{detail.label}</span>
                            <span className="font-semibold text-amber-700">{detail.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Waterfall Chart */}
      <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg mb-6">
        <div className="mb-5">
          <h3 className="text-lg font-semibold text-neutral-900">전월 대비 증감 분석</h3>
          <p className="text-xs text-neutral-500 mt-1">에너지 사용량 변화의 단계별 흐름</p>
        </div>
        <WaterfallChart data={waterfallChartData} height={320} />
      </div>

      {/* AI Analysis */}
      <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200/50 rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-purple-600 to-indigo-700 rounded-xl shadow-md">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900">AI 근본 원인 분석</h3>
              <p className="text-xs text-neutral-500 mt-0.5">머신러닝 기반 패턴 분석 및 예측</p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-700 text-white text-sm font-medium rounded-xl shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-indigo-800 transition-all">
            <Bot className="w-4 h-4" />
            AI 분석 실행
          </button>
        </div>
        <div className="p-5 bg-white rounded-xl border border-purple-200/50 shadow-sm">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Info className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-sm text-neutral-700 space-y-3 flex-1">
              <p className="font-semibold text-neutral-900">분석 요약:</p>
              <p>
                이번 달 에너지 사용량은 전월 대비 <strong className="text-red-600">5.2% 증가</strong>하였으며, 주요 원인은 HD현대중공업의 생산량 증가(+12.4%)와
                크레인 가동 시간 증가(+234시간)입니다.
              </p>
              <p>
                비용 측면에서는 도시가스 단가 상승(+8.5%)과 천연가스 가격 상승(+5.8%)이 주요 영향을 미쳤으며,
                이로 인해 총 비용이 <strong className="text-red-600">3.8% 증가</strong>했습니다.
              </p>
              <div className="pt-3 border-t border-neutral-200">
                <p className="font-semibold text-neutral-900 mb-2">권장 조치:</p>
                <ul className="space-y-2 text-neutral-700">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5">✓</span>
                    <span>크레인 가동 시간대 분산으로 피크전력 관리 <span className="font-semibold text-emerald-600">(예상 절감: 2.3억원/월)</span></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5">✓</span>
                    <span>도시가스 사용량 최적화 및 대체 에너지원 검토</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5">✓</span>
                    <span>OT 작업 시간 조정으로 조명/공조 에너지 절감</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}