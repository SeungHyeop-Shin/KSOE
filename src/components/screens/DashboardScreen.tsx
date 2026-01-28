import React, { useState } from 'react';
import { KPICard } from '../shared/KPICard';
import { DonutChart } from '../charts/DonutChart';
import { LineChart } from '../charts/LineChart';
import { FilterBar } from '../shared/FilterBar';
import { Lightbulb, AlertTriangle, Send } from 'lucide-react';

export function DashboardScreen() {
  const [selectedCompany, setSelectedCompany] = useState('전체 계열사');

  // Raw Data
  const rawEnergyData = [
    { 
      name: '전력', 
      value: 45.2, 
      color: '#2D8B3E',
      breakdown: [
        { name: 'HD한국조선해양', value: 15.8, color: '#008233' },
        { name: 'HD현대삼호', value: 14.2, color: '#003087' },
        { name: 'HD현대중공업', value: 15.2, color: '#00AD1D' }
      ]
    },
    { 
      name: '도시가스', 
      value: 28.7, 
      color: '#4A9B6E',
      breakdown: [
        { name: 'HD한국조선해양', value: 9.5, color: '#00A045' },
        { name: 'HD현대삼호', value: 9.2, color: '#0040A0' },
        { name: 'HD현대중공업', value: 10.0, color: '#00C824' }
      ]
    },
    { 
      name: '유류', 
      value: 15.3, 
      color: '#6BAA8E',
      breakdown: [
        { name: 'HD한국조선해양', value: 5.1, color: '#00B857' },
        { name: 'HD현대삼호', value: 4.8, color: '#0050B8' },
        { name: 'HD현대중공업', value: 5.4, color: '#00E030' }
      ]
    },
    { 
      name: '유틸리티', 
      value: 7.0, 
      color: '#8BBAA3',
      breakdown: [
        { name: 'HD한국조선해양', value: 2.3, color: '#00CC66' },
        { name: 'HD현대삼호', value: 2.1, color: '#0060CC' },
        { name: 'HD현대중공업', value: 2.6, color: '#00F53C' }
      ]
    },
    { 
      name: '시운전유', 
      value: 3.8, 
      color: '#A8C9B8',
      breakdown: [
        { name: 'HD한국조선해양', value: 1.2, color: '#00DD75' },
        { name: 'HD현대삼호', value: 1.1, color: '#0070DD' },
        { name: 'HD현대중공업', value: 1.5, color: '#0FFF48' }
      ]
    },
  ];

  // 사업부별 색상 팔레트 (절제된 그레이/블루그레이 톤)
  const businessUnitColors = {
    '조선사업부': '#334155', // Slate 700 (Dark Slate)
    '해양에너지사업본부': '#64748B', // Slate 500 (Medium Slate)
    '엔진기계사업부': '#94A3B8', // Slate 400 (Light Slate)
    '특수선사업부': '#CBD5E1'  // Slate 300 (Pale Slate)
  };

  const monthlyTrendData = [
    { month: '1월', HD현대삼호: 62000, HD현대중공업: 120000, HD한국조선해양: 85000 },
    { month: '2월', HD현대삼호: 60000, HD현대중공업: 115000, HD한국조선해양: 82000 },
    { month: '3월', HD현대삼호: 61000, HD현대중공업: 118000, HD한국조선해양: 84000 },
    { month: '4월', HD현대삼호: 63000, HD현대중공업: 122000, HD한국조선해양: 87000 },
    { month: '5월', HD현대삼호: 65000, HD현대중공업: 125000, HD한국조선해양: 89000 },
    { month: '6월', HD현대삼호: 66000, HD현대중공업: 128000, HD한국조선해양: 91000 },
    { month: '7월', HD현대삼호: 67000, HD현대중공업: 130000, HD한국조선해양: 92000 },
    { month: '8월', HD현대삼호: 65000, HD현대중공업: 127000, HD한국조선해양: 90000 },
    { month: '9월', HD현대삼호: 66000, HD현대중공업: 129000, HD한국조선해양: 91000 },
    { month: '10월', HD현대삼호: 64000, HD현대중공업: 126000, HD한국조선해양: 89000 },
    { month: '11월', HD현대삼호: 66000, HD현대중공업: 128000, HD한국조선해양: 90000 },
    { month: '12월', HD현대삼호: 68000, HD현대중공업: 132000, HD한국조선해양: 93000 },
  ].map(item => {
    // 각 회사별 사업부 비중 데이터 추가 (Mock Data)
    // 재생에너지 비중 추가 (Mock Data - 약 15%~20% 수준)
    const renewableRatio = 0.18; // 18% renewable
    
    return {
      ...item,
      'HD현대중공업_renewable': Math.round(item.HD현대중공업 * renewableRatio),
      'HD한국조선해양_renewable': Math.round(item.HD한국조선해양 * (renewableRatio - 0.02)),
      'HD현대삼호_renewable': Math.round(item.HD현대삼호 * (renewableRatio + 0.01)),
      _breakdown: {
        'HD현대중공업': [
          { name: '조선사업부', value: item.HD현대중공업 * 0.55, color: businessUnitColors['조선사업부'] },
          { name: '엔진기계사업부', value: item.HD현대중공업 * 0.25, color: businessUnitColors['엔진기계사업부'] },
          { name: '해양에너지사업본부', value: item.HD현대중공업 * 0.15, color: businessUnitColors['해양에너지사업본부'] },
          { name: '특수선사업부', value: item.HD현대중공업 * 0.05, color: businessUnitColors['특수선사업부'] }
        ],
        'HD한국조선해양': [
           // 한국조선해양은 지주사 성격이 강하지만 예시로 배분
          { name: '조선사업부', value: item.HD한국조선해양 * 0.45, color: businessUnitColors['조선사업부'] },
          { name: '엔진기계사업부', value: item.HD한국조선해양 * 0.15, color: businessUnitColors['엔진기계사업부'] },
          { name: '해양에너지사업본부', value: item.HD한국조선해양 * 0.30, color: businessUnitColors['해양에너지사업본부'] },
          { name: '특수선사업부', value: item.HD한국조선해양 * 0.10, color: businessUnitColors['특수선사업부'] }
        ],
        'HD현대삼호': [
          { name: '조선사업부', value: item.HD현대삼호 * 0.70, color: businessUnitColors['조선사업부'] },
          { name: '엔진기계사업부', value: item.HD현대삼호 * 0.10, color: businessUnitColors['엔진기계사업부'] },
          { name: '해양에너지사업본부', value: item.HD현대삼호 * 0.15, color: businessUnitColors['해양에너지사업본부'] },
          { name: '특수선사업부', value: item.HD현대삼호 * 0.05, color: businessUnitColors['특수선사업부'] }
        ]
      }
    };
  });

  // Derived Data Logic
  const getFilteredEnergyData = () => {
    // Company-specific color palettes
    const colorPalettes: { [key: string]: { [key: string]: string } } = {
      'HD현대삼호': {
        '전력': '#003087',
        '도시가스': '#0040A0',
        '유류': '#0050B8',
        '유틸리티': '#0060CC',
        '시운전유': '#0070DD'
      },
      'HD한국조선해양': {
        '전력': '#008233',
        '도시가스': '#00A045',
        '유류': '#00B857',
        '유틸리티': '#00CC66',
        '시운전유': '#00DD75'
      },
      'HD현대중공업': {
        '전력': '#00AD1D',
        '도시가스': '#00C824',
        '유류': '#00E030',
        '유틸리티': '#00F53C',
        '시운전유': '#0FFF48'
      }
    };

    // Company-specific color palettes for breakdown (Process)
    // Using distinct shades to differentiate processes while keeping company identity
    const processPalettes: { [key: string]: string[] } = {
      'HD현대삼호': ['#002060', '#0040A0', '#0060E0', '#3B82F6', '#93C5FD'], // Deep Blue to Light Blue
      'HD한국조선해양': ['#064E3B', '#008233', '#10B981', '#34D399', '#6EE7B7'], // Deep Green to Light Emerald
      'HD현대중공업': ['#14532D', '#15803D', '#00AD1D', '#4ADE80', '#86EFAC']  // Dark Green to Light Green
    };

    if (selectedCompany === '전체 계열사') {
      return rawEnergyData.map(item => ({
        ...item,
        breakdownTitle: '계열사별 상세'
      }));
    }

    return rawEnergyData.map(item => {
      const companyData = item.breakdown.find(b => b.name === selectedCompany);
      const value = companyData ? companyData.value : 0;
      
      // Get company specific color for this energy source
      const companyColor = colorPalettes[selectedCompany]?.[item.name] || item.color;
      
      // Get process palette for the selected company, or fallback to single color
      const currentPalette = processPalettes[selectedCompany] || [companyColor, companyColor, companyColor, companyColor, companyColor];

      // Mock Process Breakdown with distinct colors from the palette
      const processes = [
        { name: '조립공정', value: Math.round(value * 0.35 * 10) / 10, color: currentPalette[0] },
        { name: '도장공정', value: Math.round(value * 0.25 * 10) / 10, color: currentPalette[1] },
        { name: '의장공정', value: Math.round(value * 0.20 * 10) / 10, color: currentPalette[2] },
        { name: '탑재공정', value: Math.round(value * 0.15 * 10) / 10, color: currentPalette[3] },
        { name: '기타', value: Math.round(value * 0.05 * 10) / 10, color: currentPalette[4] }
      ];

      return {
        name: item.name,
        value: value,
        color: companyColor,
        breakdown: processes,
        breakdownTitle: '공정별 상세'
      };
    });
  };

  const getFilteredLines = () => {
    const allLines = [
      { dataKey: 'HD현대중공업', name: 'HD현대중공업', color: '#00AD1D' },
      { dataKey: 'HD한국조선해양', name: 'HD한국조선해양', color: '#008233' },
      { dataKey: 'HD현대삼호', name: 'HD현대삼호', color: '#003087' },
    ];

    if (selectedCompany === '전체 계열사') return allLines;
    
    // When a specific company is selected, show its main line AND a renewable energy line
    const companyLine = allLines.find(line => line.name === selectedCompany);
    if (companyLine) {
        return [
            companyLine,
            { 
              dataKey: `${selectedCompany}_renewable`, 
              name: '재생에너지 사용량', 
              color: '#9CA3AF' // Gray 400 for neutral/consulting tone
            }
        ];
    }
    return [];
  };

  const getProcessedMonthlyData = () => {
    // If a specific company is selected, we need to flatten the breakdown data 
    // so it can be used by the Bar chart directly
    if (selectedCompany !== '전체 계열사') {
      return monthlyTrendData.map(item => {
        const breakdown = item._breakdown?.[selectedCompany];
        const flattenedData: any = { ...item };
        
        if (breakdown) {
          breakdown.forEach(b => {
            flattenedData[b.name] = b.value;
          });
        }
        
        return flattenedData;
      });
    }
    
    return monthlyTrendData;
  };

  const energyCompositionData = getFilteredEnergyData();
  const lineChartLines = getFilteredLines();
  const chartData = getProcessedMonthlyData();

  // Calculate total for percentages
  const totalEnergy = energyCompositionData.reduce((sum, item) => sum + item.value, 0);

  const handleFilterChange = (index: number, value: string) => {
    if (index === 1) { // Company Filter
      setSelectedCompany(value);
    }
  };

  const filters = React.useMemo(() => [
    { label: '기간', options: ['2026-01-21', '이번 주', '이번 달', '올해', '사용자 정의'] },
    { label: '회사', options: ['전체 계열사', 'HD현대중공업', 'HD한국조선해양', 'HD현대삼호'] },
    { label: '사업부', options: ['전체 사업부', '조선사업부', '엔진기계사업부', '해양에너지사업본부', '특수선사업부'] },
  ], []);

  return (
    <div className="p-8 bg-gradient-to-br from-neutral-50 via-white to-neutral-50 relative">
      <FilterBar
        filters={filters}
        onFilterChange={handleFilterChange}
      />

      <div className="grid grid-cols-5 gap-5 mb-8">
        <KPICard
          title="총 에너지 사용량"
          value={selectedCompany === '전체 계열사' ? "2,847,523" : "942,150"}
          unit="TJ"
          change={5.2}
          changeLabel="YoY"
        />
        <KPICard
          title="총 비용"
          value={selectedCompany === '전체 계열사' ? "156.8" : "52.3"}
          unit="억원"
          change={3.8}
          changeLabel="YoY"
        />
        <KPICard
          title="생산 달성률"
          value="98.5"
          unit="%"
          change={-1.5}
          changeLabel="vs 계획"
        />
        <KPICard
          title="재생에너지 (RE100)"
          value="18.5"
          unit="%"
          change={2.1}
          changeLabel="YoY"
        />
        <KPICard
          title="CO₂ 배출량"
          value={selectedCompany === '전체 계열사' ? "458,234" : "152,400"}
          unit="tCO₂"
          change={4.5}
          changeLabel="YoY"
        />
      </div>

      <div className="grid grid-cols-5 gap-6 mb-6">
        <div className="col-span-3 bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-semibold text-neutral-900">
              {selectedCompany === '전체 계열사' ? '월별 에너지 사용량 추이' : `${selectedCompany} 에너지 및 재생에너지 사용 추이`}
            </h3>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg border border-emerald-200/50">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-emerald-700">실시간 업데이트</span>
            </div>
          </div>
          <LineChart
            data={chartData}
            lines={lineChartLines}
            xAxisKey="month"
            height={320}
            filled
          />
        </div>

        <div className="col-span-2 bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-neutral-900">에너지원별 사용 비중</h3>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <DonutChart data={energyCompositionData} height={280} showLegend={false} />
            </div>
            <div className="w-44 space-y-2.5">
              {energyCompositionData.map((item, index) => {
                const percentage = totalEnergy > 0 ? ((item.value / totalEnergy) * 100).toFixed(1) : '0.0';
                return (
                  <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-br from-neutral-50 to-white rounded-xl border border-neutral-200/50 hover:shadow-md transition-all">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <div className="text-xs text-neutral-600">{item.name}</div>
                    </div>
                    <div className="text-base font-bold text-neutral-900">{percentage}%</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-3 bg-gradient-to-br from-white to-emerald-50/30 border border-emerald-200/50 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl shadow-lg">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-neutral-900">AI 인사이트</h3>
              <p className="text-xs text-neutral-500 mt-0.5">실시간 분석 및 추천사항</p>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mb-5">
            <div className="group relative p-5 bg-white rounded-xl border border-neutral-200 hover:border-amber-300 transition-all duration-300 hover:shadow-lg overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-start gap-3">
                <div className="p-2 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-neutral-900 mb-2">비용 증가 원인 Top 3</div>
                  <ul className="text-xs text-neutral-600 space-y-1.5 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-500 mt-0.5">•</span>
                      <span>현대중공업 생산량 증가 (+12%)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-500 mt-0.5">•</span>
                      <span>도시가스 단가 상승 (+8.5%)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-500 mt-0.5">•</span>
                      <span>미포조선 OT 작업 증가</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="group relative p-5 bg-white rounded-xl border border-neutral-200 hover:border-red-300 transition-all duration-300 hover:shadow-lg overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-red-100 to-rose-100 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-start gap-3">
                <div className="p-2 bg-gradient-to-br from-red-50 to-rose-50 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-neutral-900 mb-2">생산 지연</div>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    2도크 LNG선 건조 공정 지연 심화<br/>
                    <span className="font-semibold text-red-600">(지연: 4.5Hr 예상)</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="group relative p-5 bg-white rounded-xl border border-neutral-200 hover:border-emerald-300 transition-all duration-300 hover:shadow-lg overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-emerald-100 to-green-100 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-start gap-3">
                <div className="p-2 bg-gradient-to-br from-emerald-50 to-green-50 rounded-lg">
                  <Lightbulb className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-neutral-900 mb-2">추천 조치</div>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    크레인 가동 시간 조정으로<br/>
                    <span className="font-semibold text-emerald-600">월 2.3억원 절감 가능</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-3 bg-white rounded-xl px-5 py-3.5 border border-neutral-200 transition-all">
              <input 
                type="text"
                placeholder="AI에게 에너지 관련 질문을 입력하세요..."
                className="flex-1 outline-none text-sm text-neutral-900 placeholder:text-neutral-400 bg-transparent"
              />
              <button 
                className="p-2.5 rounded-lg bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 transition-all shadow-md hover:shadow-lg"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}