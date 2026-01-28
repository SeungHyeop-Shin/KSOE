import React from 'react';
import { DonutChart } from '../charts/DonutChart';
import { LineChart } from '../charts/LineChart';
import { FilterBar } from '../shared/FilterBar';
import { DataTable } from '../shared/DataTable';
import { Building2, TrendingUp, TrendingDown, Factory } from 'lucide-react';

export function ThreeCompanyEnergyScreen() {
  const [selectedEnergy, setSelectedEnergy] = React.useState<string | null>(null);
  const [selectedCompanyFilter, setSelectedCompanyFilter] = React.useState<string>('전체');
  const [displayMode, setDisplayMode] = React.useState<string>('에너지'); // 에너지, 비용, 원단위

  const handleFilterChange = (filterIndex: number, value: string) => {
    // filterIndex 1 is the company filter
    if (filterIndex === 1) {
      setSelectedCompanyFilter(value);
    }
    // filterIndex 2 is the display mode filter
    if (filterIndex === 2) {
      setDisplayMode(value);
    }
  };

  // 비용 변환 함수: TJ를 억원으로 변환 (1 TJ ≈ 0.015억원)
  const convertToWon = (tjValue: number): string => {
    const wonValue = tjValue * 0.015;
    return wonValue.toLocaleString('ko-KR', { maximumFractionDigits: 1 });
  };

  // 원단위 변환 함수: TJ/톤
  const convertToIntensity = (tjValue: number): string => {
    // 가정: 생산량 대비 원단위 (예: TJ를 10000으로 나눔)
    const intensityValue = tjValue / 10000;
    return intensityValue.toLocaleString('ko-KR', { maximumFractionDigits: 2 });
  };

  // 표시 값 및 단위 가져오기
  const getDisplayValue = (tjValue: number): { value: string; unit: string } => {
    if (displayMode === '비용') {
      return { value: convertToWon(tjValue), unit: '억원' };
    } else if (displayMode === '원단위') {
      return { value: convertToIntensity(tjValue), unit: 'TJ/톤' };
    } else {
      return { value: tjValue.toLocaleString('ko-KR'), unit: 'TJ' };
    }
  };

  // 숫자 문자열을 파싱하여 변환
  const parseAndConvert = (valueStr: string): { value: string; unit: string } => {
    const numericValue = parseFloat(valueStr.replace(/,/g, ''));
    return getDisplayValue(numericValue);
  };

  const totalEnergyData = [
    { 
      name: '전력', 
      value: 45.2, 
      color: '#2D8B3E',
      breakdown: [
        { name: 'HD현대삼호', value: 10.6, color: '#003087' },
        { name: 'HD한국조선해양', value: 14.2, color: '#008233' },
        { name: 'HD현대중공업', value: 20.4, color: '#00AD1D' }
      ]
    },
    { 
      name: '도시가스', 
      value: 28.7, 
      color: '#4A9B6E',
      breakdown: [
        { name: 'HD현대삼호', value: 6.8, color: '#0040A0' },
        { name: 'HD한국조선해양', value: 9.0, color: '#00A045' },
        { name: 'HD현대중공업', value: 12.9, color: '#00C824' }
      ]
    },
    { 
      name: '유류', 
      value: 15.3, 
      color: '#6BAA8E',
      breakdown: [
        { name: 'HD현대삼호', value: 3.6, color: '#0050B8' },
        { name: 'HD한국조선해양', value: 4.8, color: '#00B857' },
        { name: 'HD현대중공업', value: 6.9, color: '#00E030' }
      ]
    },
    { 
      name: '유틸리티', 
      value: 7.0, 
      color: '#8BBAA3',
      breakdown: [
        { name: 'HD현대삼호', value: 1.6, color: '#0060CC' },
        { name: 'HD한국조선해양', value: 2.2, color: '#00CC66' },
        { name: 'HD현대중공업', value: 3.1, color: '#00F53C' }
      ]
    },
    { 
      name: '시운전유', 
      value: 3.8, 
      color: '#A8C9B8',
      breakdown: [
        { name: 'HD현대삼호', value: 0.9, color: '#0070DD' },
        { name: 'HD한국조선해양', value: 1.2, color: '#00DD75' },
        { name: 'HD현대중공업', value: 1.8, color: '#0FFF48' }
      ]
    },
  ];

  const hyundaiHeavyData = [
    { name: '전력', value: 580234, color: '#00AD1D' },
    { name: '도시가스', value: 368145, color: '#00C824' },
    { name: '유류', value: 196567, color: '#00E030' },
    { name: '유틸리티', value: 89234, color: '#00F53C' },
    { name: '시운전유', value: 50387, color: '#0FFF48' },
  ];

  const mipoData = [
    { name: '전력', value: 404567, color: '#008233' },
    { name: '도시가스', value: 256789, color: '#00A045' },
    { name: '유류', value: 136234, color: '#00B857' },
    { name: '유틸리티', value: 62456, color: '#00CC66' },
    { name: '시운전유', value: 34188, color: '#00DD75' },
  ];

  const samhoData = [
    { name: '전력', value: 302145, color: '#003087' },
    { name: '도시가스', value: 192456, color: '#0040A0' },
    { name: '유류', value: 102345, color: '#0050B8' },
    { name: '유틸리티', value: 46789, color: '#0060CC' },
    { name: '시운전유', value: 24987, color: '#0070DD' },
  ];

  const monthlyTrendData = [
    { month: '1월', HD현대중공업: 105200, HD한국조선해양: 73400, HD현대삼호: 54800 },
    { month: '2월', HD현대중공업: 102800, HD한국조선해양: 71900, HD현대삼호: 53600 },
    { month: '3월', HD현대중공업: 104500, HD한국조선해양: 73100, HD현대삼호: 54500 },
    { month: '4월', HD현대중공업: 106900, HD한국조선해양: 74800, HD현대삼호: 55800 },
    { month: '5월', HD현대중공업: 108600, HD한국조선해양: 76000, HD현대삼호: 56700 },
    { month: '6월', HD현대중공업: 110200, HD한국조선해양: 77100, HD현대삼호: 57500 },
    { month: '7월', HD현대중공업: 111500, HD한국조선해양: 78000, HD현대삼호: 58200 },
    { month: '8월', HD현대중공업: 109800, HD한국조선해양: 76800, HD현대삼호: 57300 },
    { month: '9월', HD현대중공업: 110600, HD한국조선해양: 77400, HD현대삼호: 57800 },
    { month: '10월', HD현대중공업: 108400, HD한국조선해양: 75900, HD현대삼호: 56600 },
    { month: '11월', HD현대중공업: 109700, HD한국조선해양: 76800, HD현대삼호: 57300 },
    { month: '12월', HD현대중공업: 112300, HD한국조선해양: 78600, HD현대삼호: 58600 },
  ];

  const companyStats = [
    { 
      name: 'HD현대삼호', 
      total: '668,722', 
      ratio: 23.5, 
      yoy: 6.1, 
      color: '#003087',
      gradient: 'from-blue-600 to-blue-800'
    },
    { 
      name: 'HD한국조선해양', 
      total: '894,234', 
      ratio: 31.4, 
      yoy: 4.8, 
      color: '#008233',
      gradient: 'from-green-600 to-emerald-700'
    },
    { 
      name: 'HD현대중공업', 
      total: '1,284,567', 
      ratio: 45.1, 
      yoy: 5.2, 
      color: '#00AD1D',
      gradient: 'from-emerald-500 to-green-600'
    },
  ];

  return (
    <div className="p-8 bg-gradient-to-br from-neutral-50 via-white to-neutral-50 relative">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl shadow-lg">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">3사 에너지 비교 분석</h2>
            <p className="text-sm text-neutral-600 mt-0.5">HD현대삼호 · HD한국조선해양 · HD현대중공업</p>
          </div>
        </div>
      </div>

      <FilterBar
        filters={[
          { label: '기간', options: ['2026-01-21', '이번 주', '이번 달', '올해', '사용자 정의'] },
          { label: '회사', options: ['전체', 'HD현대삼호', 'HD한국조선해양', 'HD현대중공업', '사용자 정의'] },
          { label: '비교 기준', options: ['에너지', '비용', '원단위'] },
        ]}
        onFilterChange={handleFilterChange}
      />

      {/* Company Stats Cards */}
      {selectedCompanyFilter === '사용자 정의' ? (
        // Original Detailed Cards with Donut Charts
        <div className="grid grid-cols-3 gap-6 mb-6">
          {companyStats.map((company, idx) => {
            // Map each company to its corresponding donut chart data
            const chartData = idx === 0 ? samhoData : idx === 1 ? mipoData : hyundaiHeavyData;
            const displayData = parseAndConvert(company.total);
            
            return (
              <div key={idx} className="group relative bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden min-h-[520px] flex flex-col">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${company.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                
                <div className="relative flex flex-col flex-1">
                  {/* Header - Company name and YoY */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <div className={`p-2 bg-gradient-to-br ${company.gradient} rounded-lg shadow-md`}>
                        <Factory className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="font-semibold text-neutral-900">{company.name}</h3>
                    </div>
                    <div className={`flex items-center gap-1 px-2.5 py-1 rounded-lg ${company.yoy >= 0 ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                      {company.yoy >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                      <span className="text-xs font-semibold">YoY {company.yoy >= 0 ? '+' : ''}{company.yoy}%</span>
                    </div>
                  </div>

                  {/* Donut Chart */}
                  <div className="flex items-center justify-center mb-3 mt-8">
                    <DonutChart data={chartData} height={260} showLegend={true} />
                  </div>

                  {/* Bottom section - pushed to bottom */}
                  <div className="mt-auto space-y-4">
                    {/* Total Energy Usage */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-neutral-600">총 에너지 사용량</span>
                      <div className="text-2xl font-bold text-neutral-900">{displayData.value} <span className="text-base font-medium text-neutral-500">{displayData.unit}</span></div>
                    </div>

                    {/* Ratio */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-neutral-600">전체 대비 비중</span>
                      <span className="text-xl font-bold" style={{ color: company.color }}>{company.ratio}%</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        // Simple KPI Cards for Default View
        <div className="grid grid-cols-3 gap-6 mb-6">
          {companyStats.map((company, idx) => {
            const displayData = parseAndConvert(company.total);
            
            return (
            <div key={idx} className="group relative bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${company.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
              
              <div className="relative flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-3 bg-gradient-to-br ${company.gradient} rounded-xl shadow-md`}>
                    <Factory className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-neutral-900">{company.name}</h3>
                </div>
                <div className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg ${company.yoy >= 0 ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                  {company.yoy >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span className="text-sm font-bold">{company.yoy >= 0 ? '+' : ''}{company.yoy}%</span>
                </div>
              </div>

              <div className="relative space-y-4">
                <div>
                  <p className="text-xs text-neutral-500 mb-1">총 에너지 사용량</p>
                  <div className="text-3xl font-bold text-neutral-900">
                    {displayData.value} <span className="text-lg font-medium text-neutral-500">{displayData.unit}</span>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-neutral-500 mb-1">전체 대비 비중</p>
                  <div className="text-2xl font-bold" style={{ color: company.color }}>
                    {company.ratio}%
                  </div>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      )}

      {/* Main Chart */}
      <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-neutral-900">3사 에너지 구성 비교</h3>
            <p className="text-xs text-neutral-500 mt-1">2026년 1월 기준</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg border border-emerald-200/50">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-medium text-emerald-700">실시간 집계</span>
          </div>
        </div>
        
        {/* Grid layout: Left summary + Center chart */}
        <div className="relative mb-4">
          {/* Left: Total Summary - Fixed width matching energy card */}
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 flex flex-col justify-center gap-4" style={{ width: 'calc((100% - 3.75rem) / 5)' }}>
            {/* Total Energy Usage */}
            <div className="group relative bg-gradient-to-br from-emerald-50 via-green-50 to-emerald-50 rounded-xl p-4 border border-emerald-200/50 hover:shadow-md transition-all duration-300">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full blur-2xl opacity-20"></div>
              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg shadow-sm">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wide">총 에너지 사용량</span>
                </div>
                <div className="text-2xl font-bold text-neutral-900 mb-0.5">
                  {(2847523).toLocaleString('ko-KR')} <span className="text-sm font-medium text-neutral-500">TJ</span>
                </div>
                <div className="text-xs text-neutral-600">3사 통합 집계</div>
              </div>
            </div>

            {/* Total Cost */}
            <div className="group relative bg-gradient-to-br from-blue-50 via-sky-50 to-blue-50 rounded-xl p-4 border border-blue-200/50 hover:shadow-md transition-all duration-300">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-sky-600 rounded-full blur-2xl opacity-20"></div>
              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 bg-gradient-to-br from-blue-500 to-sky-600 rounded-lg shadow-sm">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-xs font-semibold text-blue-700 uppercase tracking-wide">총 에너지 비용</span>
                </div>
                <div className="text-2xl font-bold text-neutral-900 mb-0.5">
                  {(42712.8).toLocaleString('ko-KR', { maximumFractionDigits: 1 })} <span className="text-sm font-medium text-neutral-500">억원</span>
                </div>
                <div className="text-xs text-neutral-600">예상 에너지 비용</div>
              </div>
            </div>
          </div>

          {/* Center: Donut Chart - Aligned with middle company card above */}
          <div className="flex items-center justify-center">
            <DonutChart data={totalEnergyData} height={280} showLegend={true} tooltipOffset={950} />
          </div>
        </div>

        <div className="grid grid-cols-5 gap-3 mt-4 relative">
          {[
            { label: '전력', value: '45.2%', color: '#2D8B3E' },
            { label: '도시가스', value: '28.7%', color: '#4A9B6E' },
            { label: '유류', value: '15.3%', color: '#6BAA8E' },
            { label: '유틸리티', value: '7.0%', color: '#8BBAA3' },
            { label: '시운전유', value: '3.8%', color: '#A8C9B8' },
          ].map((item, idx) => {
            const energyData = totalEnergyData.find(e => e.name === item.label);
            const isSelected = selectedEnergy === item.label;
            
            return (
              <div key={idx} className="relative">
                <div 
                  onClick={() => setSelectedEnergy(isSelected ? null : item.label)}
                  className={`
                    p-3 bg-gradient-to-br from-neutral-50 to-white rounded-xl border border-neutral-200/50 
                    hover:shadow-md hover:scale-105 transition-all duration-300 cursor-pointer
                    ${isSelected ? 'ring-2 ring-emerald-500 shadow-lg scale-105' : ''}
                  `}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <div className="text-xs text-neutral-600">{item.label}</div>
                  </div>
                  <div className="text-lg font-bold text-neutral-900">{item.value}</div>
                </div>
                
                {/* Tooltip */}
                {isSelected && energyData && energyData.breakdown && (
                  <div 
                    className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 z-50 animate-in fade-in slide-in-from-bottom-2 duration-300"
                    style={{ minWidth: '300px' }}
                  >
                    {/* Arrow */}
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                      <div className="w-4 h-4 bg-gradient-to-br from-emerald-500 to-green-600 rotate-45 border-r border-b border-emerald-400/50"></div>
                    </div>
                    
                    {/* Tooltip content */}
                    <div className="relative bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-700 rounded-2xl p-[1px] shadow-2xl">
                      <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-5">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-bold text-neutral-900 text-base">{item.label}</h4>
                          <div className="px-3 py-1 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg border border-emerald-200/50">
                            <span className="text-sm font-bold text-emerald-700">{item.value}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
                            계열사별 상세
                          </div>
                          {energyData.breakdown.map((company, companyIdx) => (
                            <div 
                              key={companyIdx} 
                              className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-neutral-50 to-white hover:from-emerald-50 hover:to-green-50 transition-all duration-300 group border border-neutral-200/50 hover:border-emerald-200"
                            >
                              <div className="flex items-center gap-2.5 flex-1 min-w-0">
                                <div 
                                  className="w-3 h-3 rounded-full shadow-md group-hover:scale-110 transition-transform flex-shrink-0" 
                                  style={{ backgroundColor: company.color }}
                                ></div>
                                <span className="text-xs font-medium text-neutral-700 group-hover:text-neutral-900 transition-colors whitespace-nowrap">
                                  {company.name}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 flex-shrink-0">
                                <span className="text-sm font-bold text-neutral-900">{company.value}%</span>
                                <div className="w-12 h-2 bg-neutral-200 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-gradient-to-r from-emerald-500 to-green-600 transition-all duration-500"
                                    style={{ width: `${(company.value / parseFloat(item.value)) * 100}%` }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        <div className="mt-4 pt-3 border-t border-neutral-200/50 text-center">
                          <p className="text-xs text-neutral-500">클릭하여 닫기</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 mb-6">
        <div className="mb-5">
          <h3 className="text-lg font-semibold text-neutral-900">월별 에너지 사용량 추이</h3>
          <p className="text-xs text-neutral-500 mt-1">최근 12개월 비교</p>
        </div>
        <LineChart
          data={monthlyTrendData}
          lines={[
            { dataKey: 'HD현대중공업', name: 'HD현대중공업', color: '#00AD1D' },
            { dataKey: 'HD한국조선해양', name: 'HD한국조선해양', color: '#008233' },
            { dataKey: 'HD현대삼호', name: 'HD현대삼호', color: '#003087' },
          ]}
          xAxisKey="month"
          height={320}
          filled
        />
      </div>

      {/* Data Table */}
      <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200/50 bg-gradient-to-r from-neutral-50 to-white">
          <h3 className="text-lg font-semibold text-neutral-900">에너지원별 상세 내역</h3>
          <p className="text-xs text-neutral-500 mt-1">각 에너지원별 3사 사용량 및 전년 대비 증감율 분석</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-200 bg-gradient-to-r from-neutral-50 to-neutral-100/50">
                <th className="px-4 py-3 text-center font-semibold text-neutral-700 sticky left-0 bg-neutral-50 border-r border-neutral-200">
                  에너지원
                </th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700 border-r border-neutral-200 w-[18%]">
                  HD현대삼호
                </th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700 border-r border-neutral-200 w-[18%]">
                  HD한국조선해양
                </th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700 border-r border-neutral-200 w-[18%]">
                  HD현대중공업
                </th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700 border-r border-neutral-200">
                  합계
                </th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700 border-r border-neutral-200">
                  비중
                </th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700">
                  YoY
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ['전력', '302,145', '404,567', '580,234', '1,286,946', '45.2%', '+5.2%'],
                ['도시가스', '192,456', '256,789', '368,145', '817,390', '28.7%', '+8.1%'],
                ['유류', '102,345', '136,234', '196,567', '435,146', '15.3%', '-2.3%'],
                ['유틸리티', '46,789', '62,456', '89,234', '198,479', '7.0%', '+1.8%'],
                ['시운전유', '24,987', '34,188', '50,387', '109,562', '3.8%', '+0.5%'],
                ['합계', '668,722', '894,234', '1,284,567', '2,847,523', '100%', '+5.2%'],
              ].map((row, rowIdx) => {
                const isTotal = String(row[0]).includes('합계');
                const isLastBeforeTotal = rowIdx === 4;
                
                return (
                  <tr 
                    key={rowIdx} 
                    className={`
                      border-b border-neutral-200 
                      ${isLastBeforeTotal ? 'border-b-2 border-b-emerald-500' : ''}
                      ${isTotal ? 'border-t-2 border-emerald-500 bg-gradient-to-r from-emerald-50 to-green-50 font-semibold' : 'hover:bg-emerald-50/30'}
                      transition-colors group
                    `}
                  >
                    {row.map((cell, cellIdx) => {
                      const cellStr = String(cell);
                      const isPercentage = cellStr.includes('%');
                      const isPositive = cellStr.startsWith('+');
                      const isNegative = cellStr.startsWith('-') && !cellStr.includes('TOE');
                      
                      // 셀 값 변환 (TOE 값인 경우)
                      let displayCell = cell;
                      if (cellIdx >= 1 && cellIdx <= 4 && !isPercentage) {
                        const converted = parseAndConvert(cellStr);
                        displayCell = `${converted.value} ${converted.unit}`;
                      }
                      
                      let cellClass = 'px-4 py-3 text-center';
                      
                      // 첫 번째 열 (에너지원명)
                      if (cellIdx === 0) {
                        cellClass += ` ${isTotal ? 'sticky left-0 bg-gradient-to-r from-emerald-50 to-green-50 border-r border-emerald-200 font-bold text-neutral-900' : 'font-semibold text-neutral-900 sticky left-0 bg-white group-hover:bg-emerald-50/30 border-r border-neutral-200 transition-colors'}`;
                      } 
                      // 합계 행 스타일링
                      else if (isTotal) {
                        if (cellIdx === row.length - 3 || cellIdx === row.length - 2 || cellIdx === row.length - 1) {
                          // 마지막 3개 컬럼 강조 (합계, 비중, YoY)
                          cellClass += ' font-bold text-emerald-700';
                        } else {
                          cellClass += ' text-neutral-900';
                        }
                      } 
                      // 일반 데이터
                      else {
                        cellClass += ' text-neutral-700';
                        
                        // YoY 증감률 색상 코딩
                        if (cellIdx === row.length - 1 && isPercentage) {
                          if (isPositive) {
                            cellClass += ' text-red-600 font-semibold';
                          } else if (isNegative) {
                            cellClass += ' text-blue-600 font-semibold';
                          }
                        }
                      }
                      
                      // 구분선 추가
                      if (cellIdx !== row.length - 1) {
                        cellClass += ' border-r border-neutral-200';
                      }
                      
                      return (
                        <td key={cellIdx} className={cellClass}>
                          {cellIdx === row.length - 1 && isPercentage && !isTotal ? (
                            <span className={`inline-block px-2 py-1 rounded ${
                              isPositive ? 'bg-red-50 text-red-600' : isNegative ? 'bg-blue-50 text-blue-600' : ''
                            }`}>
                              {displayCell}
                            </span>
                          ) : (
                            displayCell
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}