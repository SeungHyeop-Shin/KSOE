import React, { useState, useMemo } from 'react';
import { FilterBar } from '../shared/FilterBar';
import { LineChart } from '../charts/LineChart';
import { BarChart } from '../charts/BarChart';
import { ChartPlaceholder } from '../shared/ChartPlaceholder';
import { LinkIcon, Calendar, TrendingUp, Ship, Activity, ChevronDown, ChevronRight, CornerDownRight } from 'lucide-react';

export function ProductionScheduleScreen() {
  const [expandedCompanies, setExpandedCompanies] = useState<string[]>([]);
  const [expandedUnits, setExpandedUnits] = useState<string[]>([]);
  const [companyFilter, setCompanyFilter] = useState('전체 계열사');
  const [unitFilter, setUnitFilter] = useState('전체 사업부');

  const filters = useMemo(() => [
    { label: '기간', options: ['2026-01-21', '이번 주', '이번 달', '올해', '사용자 정의'] },
    { label: '회사', options: ['전체 계열사', 'HD현대중공업', 'HD한국조선해양', 'HD현대삼호'] },
    { label: '사업부', options: ['전체 사업부', '조선사업부', '엔진기계사업부', '해양에너지사업부', '특수선사업부'] },
  ], []);

  const toggleCompany = (company: string) => {
    setExpandedCompanies(prev => 
      prev.includes(company) ? prev.filter(c => c !== company) : [...prev, company]
    );
  };

  const toggleUnit = (unitKey: string) => {
    setExpandedUnits(prev => 
      prev.includes(unitKey) ? prev.filter(u => u !== unitKey) : [...prev, unitKey]
    );
  };

  const productionData = [
    {
      company: 'HD현대중공업',
      units: [
        { 
          name: '조선사업부', 
          projects: [
            { type: 'H.1234', process: 'K/L', planStart: '2026-01-15', planEnd: '2026-02-28', progress: '45%', delay: '3일', reason: '크레인 집중', color: '#00AD1D' },
            { type: 'P.5678', process: 'L/C', planStart: '2026-01-10', planEnd: '2026-03-15', progress: '62%', delay: '-2일', reason: '도장 진행', color: '#00AD1D' },
            { type: 'H.0910', process: 'D/L', planStart: '2026-01-22', planEnd: '2026-03-10', progress: '28%', delay: '0일', reason: '-', color: '#00AD1D' }
          ]
        },
        { 
          name: '엔진기계사업부', 
          projects: [
            { type: 'E.2201', process: 'S/C', planStart: '2026-01-12', planEnd: '2026-02-15', progress: '55%', delay: '1일', reason: '부품 대기', color: '#00AD1D' },
            { type: 'E.2202', process: 'K/E', planStart: '2026-02-01', planEnd: '2026-02-28', progress: '10%', delay: '0일', reason: '-', color: '#00AD1D' }
          ] 
        },
        { 
          name: '해양에너지사업본부', 
          projects: [
            { type: 'O.7001', process: 'C/A', planStart: '2026-01-05', planEnd: '2026-03-20', progress: '30%', delay: '5일', reason: '자재 지연', color: '#00AD1D' }
          ] 
        },
        { 
          name: '특수선사업부', 
          projects: [
            { type: 'N.8001', process: 'S/C', planStart: '2026-01-18', planEnd: '2026-04-10', progress: '15%', delay: '0일', reason: '-', color: '#00AD1D' }
          ] 
        }
      ]
    },
    {
      company: 'HD한국조선해양',
      units: [
        { 
          name: '조선사업부', 
          projects: [
            { type: 'M.3401', process: 'S/C', planStart: '2026-01-20', planEnd: '2026-02-20', progress: '38%', delay: '0일', reason: '-', color: '#008233' },
            { type: 'M.3402', process: 'S/C', planStart: '2026-01-25', planEnd: '2026-02-10', progress: '22%', delay: '1일', reason: '자재 입고 지연', color: '#008233' }
          ]
        },
        { 
          name: '엔진기계사업부', 
          projects: [
            { type: 'E.3101', process: 'K/L', planStart: '2026-01-15', planEnd: '2026-02-25', progress: '40%', delay: '-1일', reason: '공정 개선', color: '#008233' }
          ] 
        },
        { 
          name: '해양에너지사업본부', 
          projects: [
             { type: 'O.7101', process: 'C/A', planStart: '2026-02-01', planEnd: '2026-03-30', progress: '5%', delay: '0일', reason: '-', color: '#008233' }
          ] 
        },
        { 
          name: '특수선사업부', 
          projects: [] 
        }
      ]
    },
    {
      company: 'HD현대삼호',
      units: [
        { 
          name: '조선사업부', 
          projects: [
            { type: 'S.4501', process: 'K/L', planStart: '2026-01-18', planEnd: '2026-03-01', progress: '51%', delay: '5일', reason: '우천 영향', color: '#003087' },
            { type: 'S.4502', process: 'L/C', planStart: '2026-01-12', planEnd: '2026-02-25', progress: '68%', delay: '-1일', reason: '생산성 향상', color: '#003087' }
          ]
        },
        { 
          name: '엔진기계사업부', 
          projects: [
            { type: 'E.4101', process: 'S/C', planStart: '2026-01-20', planEnd: '2026-03-05', progress: '33%', delay: '2일', reason: '인력 부족', color: '#003087' }
          ] 
        },
        { 
          name: '해양에너지사업본부', 
          projects: [] 
        },
        { 
          name: '특수선사업부', 
          projects: [
             { type: 'N.8201', process: 'K/E', planStart: '2026-01-10', planEnd: '2026-02-28', progress: '60%', delay: '0일', reason: '-', color: '#003087' }
          ] 
        }
      ]
    }
  ];

  const productionEnergyData = [
    { month: '1월', 생산량: 85000, 에너지사용량: 233000, 에너지비용: 1035 },
    { month: '2월', 생산량: 82000, 에너지사용량: 227000, 에너지비용: 1007 },
    { month: '3월', 생산량: 84000, 에너지사용량: 232000, 에너지비용: 1031 },
    { month: '4월', 생산량: 87000, 에너지사용량: 238000, 에너지비용: 1055 },
    { month: '5월', 생산량: 89000, 에너지사용량: 241000, 에너지비용: 1068 },
    { month: '6월', 생산량: 91000, 에너지사용량: 245000, 에너지비용: 1085 },
    { month: '7월', 생산량: 92000, 에너지사용량: 247000, 에너지비용: 1094 },
    { month: '8월', 생산량: 90000, 에너지사용량: 242000, 에너지비용: 1072 },
    { month: '9월', 생산량: 91000, 에너지사용량: 244000, 에너지비용: 1081 },
    { month: '10월', 생산량: 89000, 에너지사용량: 239000, 에너지비용: 1059 },
    { month: '11월', 생산량: 90000, 에너지사용량: 243000, 에너지비용: 1077 },
    { month: '12월', 생산량: 93000, 에너지사용량: 250000, 에너지비용: 1108 },
  ];

  const monthlyCostData = [
    { month: '1월', 생산량: 85, 에너지비용: 1035 },
    { month: '2월', 생산량: 82, 에너지비용: 1007 },
    { month: '3월', 생산량: 84, 에너지비용: 1031 },
    { month: '4월', 생산량: 87, 에너지비용: 1055 },
    { month: '5월', 생산량: 89, 에너지비용: 1068 },
    { month: '6월', 생산량: 91, 에너지비용: 1085 },
    { month: '7월', 생산량: 92, 에너지비용: 1094 },
    { month: '8월', 생산량: 90, 에너지비용: 1072 },
    { month: '9월', 생산량: 91, 에너지비용: 1081 },
    { month: '10월', 생산량: 89, 에너지비용: 1059 },
    { month: '11월', 생산량: 90, 에너지비용: 1077 },
    { month: '12월', 생산량: 93, 에너지비용: 1108 },
  ];

  return (
    <div className="p-8 bg-gradient-to-br from-neutral-50 via-white to-neutral-50 relative">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl shadow-lg">
            <Ship className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">생산 스케줄 연계 분석</h2>
            <p className="text-sm text-neutral-600 mt-0.5">3사 호선/제품별 생산 일정과 에너지 사용량 연관 분석</p>
          </div>
        </div>
      </div>

      {/* System Integration Status */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200/50 rounded-2xl p-5 mb-6 shadow-md">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white rounded-xl shadow-sm">
            <LinkIcon className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold text-neutral-900 mb-1">생산관리시스템 연계</div>
            <div className="text-xs text-neutral-600">실시간 생산 일정 및 실적 데이터 연동 중</div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-blue-200/50 shadow-sm">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-medium text-emerald-700">연동 중</span>
          </div>
          <button className="px-5 py-2.5 bg-white border border-neutral-200 rounded-xl text-sm font-medium hover:bg-neutral-50 hover:shadow-md transition-all">
            연동 설정
          </button>
        </div>
      </div>

      <FilterBar
        filters={filters}
        onFilterChange={(idx, val) => {
          if (idx === 1) {
            setCompanyFilter(val);
            if (val !== '전체 계열사') {
              setExpandedCompanies([val]);
            } else {
              setExpandedCompanies([]);
            }
          } else if (idx === 2) {
            setUnitFilter(val);
            if (val !== '전체 사업부') {
              const relevantCompanies = productionData
                .filter(d => d.units.some(u => u.name === val))
                .map(d => d.company);
              setExpandedCompanies(relevantCompanies);
              
              const relevantUnits = productionData
                .flatMap(d => d.units
                  .filter(u => u.name === val)
                  .map(u => `${d.company}-${u.name}`)
                );
              setExpandedUnits(relevantUnits);
            } else {
              setExpandedUnits([]);
            }
          }
        }}
      />

      {/* Production Schedule Table */}
      <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl shadow-lg mb-6 overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200/50 bg-gradient-to-r from-neutral-50 to-white">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-neutral-900">호선/제품별 생산 스케줄</h3>
          </div>
          <p className="text-xs text-neutral-500 mt-1">현재 진행 중인 주요 호선 및 공정 현황</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm table-fixed">
            <colgroup>
              <col className="w-[15%]" />
              <col className="w-[14%]" />
              <col className="w-[13%]" />
              <col className="w-[13%]" />
              <col className="w-[13%]" />
              <col className="w-[11%]" />
              <col className="w-[21%]" />
            </colgroup>
            <thead>
              <tr className="border-b border-neutral-200 bg-gradient-to-r from-neutral-50 to-neutral-100/50">
                <th className="px-4 py-3 text-center font-semibold text-neutral-700">회사</th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700">공정단계</th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700">계획시작</th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700">계획종료</th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700">진행률</th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700">지연일수</th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700">주요 지연/단축 사유</th>
              </tr>
            </thead>
            <tbody>
              {productionData
                .filter(data => companyFilter === '전체 계열사' || data.company === companyFilter)
                .flatMap((companyData) => {
                const filteredUnits = companyData.units.filter(u => unitFilter === '전체 사업부' || u.name === unitFilter);

                if (filteredUnits.length === 0) return [];

                const isCompanyExpanded = expandedCompanies.includes(companyData.company);
                const rows = [];

                // Company Row
                rows.push(
                  <tr 
                    key={companyData.company}
                    className="border-b border-neutral-200 hover:bg-neutral-50/80 transition-colors cursor-pointer bg-neutral-50/30"
                    onClick={() => toggleCompany(companyData.company)}
                  >
                    <td className="px-4 py-4 text-neutral-900 font-bold flex items-center gap-2 truncate">
                      {isCompanyExpanded ? <ChevronDown className="w-4 h-4 text-neutral-500 flex-shrink-0" /> : <ChevronRight className="w-4 h-4 text-neutral-500 flex-shrink-0" />}
                      <span className="text-sm truncate">{companyData.company}</span>
                    </td>
                    <td colSpan={5}></td>
                    <td className="px-4 py-4 text-neutral-400 text-xs italic text-center">
                      {filteredUnits.reduce((acc, unit) => acc + unit.projects.length, 0)} projects
                    </td>
                  </tr>
                );

                // Business Units & Projects
                if (isCompanyExpanded) {
                  filteredUnits.forEach((unit) => {
                    const unitKey = `${companyData.company}-${unit.name}`;
                    const isUnitExpanded = expandedUnits.includes(unitKey);
                    const hasProjects = unit.projects.length > 0;
                    
                    // Unit Row
                    rows.push(
                      <tr 
                        key={unitKey}
                        className={`border-b border-neutral-100 hover:bg-neutral-50 transition-colors cursor-pointer ${hasProjects ? '' : 'opacity-60'}`}
                        onClick={() => hasProjects && toggleUnit(unitKey)}
                      >
                        <td className="px-4 py-3 pl-10 text-neutral-800 font-medium flex items-center gap-2 truncate">
                          {hasProjects ? (
                            isUnitExpanded ? <ChevronDown className="w-4 h-4 text-emerald-600 flex-shrink-0" /> : <ChevronRight className="w-4 h-4 text-neutral-400 flex-shrink-0" />
                          ) : (
                            <div className="w-4 h-4 flex-shrink-0" /> // Spacer
                          )}
                          <span className="truncate">{unit.name}</span>
                        </td>
                        <td colSpan={5}></td>
                        <td className="px-4 py-3 text-neutral-400 text-xs text-center">
                          {hasProjects ? `${unit.projects.length} Active Projects` : '-'}
                        </td>
                      </tr>
                    );

                    // Projects
                    if (isUnitExpanded) {
                      unit.projects.forEach((row, pIdx) => {
                        rows.push(
                          <tr key={`${unitKey}-${pIdx}`} className="border-b border-neutral-100 bg-white hover:bg-blue-50/30 transition-colors group">
                            <td className="px-4 py-3.5 pl-16 text-neutral-700 text-sm font-medium flex items-center gap-2 truncate">
                              <CornerDownRight className="w-3 h-3 text-neutral-300 flex-shrink-0" />
                              <span className="truncate">{row.type}</span>
                            </td>
                            <td className="px-4 py-3.5 text-center">
                              <span className="px-2 py-1.5 bg-neutral-100 text-neutral-700 rounded-lg text-xs font-medium inline-block w-20 text-center">{row.process}</span>
                            </td>
                            <td className="px-4 py-3.5 text-center text-neutral-600 text-xs">{row.planStart}</td>
                            <td className="px-4 py-3.5 text-center text-neutral-600 text-xs">{row.planEnd}</td>
                            <td className="px-4 py-3.5 text-center">
                              <div className="inline-flex items-center gap-2">
                                <div className="w-24 h-2 bg-neutral-200 rounded-full overflow-hidden">
                                  <div className="h-full bg-gradient-to-r from-emerald-500 to-green-600 transition-all" style={{ width: row.progress }}></div>
                                </div>
                                <span className="text-neutral-900 font-semibold text-xs">{row.progress}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3.5 text-center">
                              <span className={`text-xs font-medium ${
                                row.delay.includes('-') ? 'text-blue-600' : 
                                row.delay === '0일' ? 'text-neutral-500' : 'text-red-600'
                              }`}>
                                {row.delay}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 text-center">
                              <span className="px-3 py-1.5 bg-amber-50 text-amber-700 text-xs rounded-lg font-medium border border-amber-200 block w-fit mx-auto truncate">{row.reason}</span>
                            </td>
                          </tr>
                        );
                      });
                    }
                  });
                }

                return rows;
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Timeline Chart */}
      <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg mb-6 relative z-20">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-neutral-900">주요 이벤트 타임라인</h3>
            <p className="text-xs text-neutral-500 mt-1">호선별 주요 공정 일정 및 실적 (계획 vs 실제)</p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-neutral-200 rounded"></div>
              <span className="text-neutral-600">계획</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-emerald-500 rounded"></div>
              <span className="text-neutral-600">실적(진행)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span className="text-neutral-600">지연</span>
            </div>
          </div>
        </div>
        
        <div className="relative pt-6">
          {/* Timeline Grid */}
          <div className="absolute top-0 left-24 right-0 h-full flex justify-between pointer-events-none text-xs text-neutral-400 border-t border-neutral-200">
            {['1월 1주', '1월 2주', '1월 3주', '1월 4주', '2월 1주', '2월 2주', '2월 3주', '2월 4주'].map((week, i) => (
              <div key={i} className="h-full border-l border-neutral-100 pl-1 pt-1">{week}</div>
            ))}
          </div>

          <div className="space-y-6 relative z-10 mt-6">
            {[
              { id: 'H2501', name: 'LNG운반선 174K', planStart: 0, planDuration: 60, actStart: 0, actDuration: 25, status: 'delay', delay: 10, delayDays: 3 },
              { id: 'H2502', name: '컨테이너선 24K', planStart: 10, planDuration: 70, actStart: 10, actDuration: 45, status: 'ontime', delay: 0, delayDays: 0 },
              { id: 'M3401', name: 'MR탱커 50K', planStart: 20, planDuration: 40, actStart: 20, actDuration: 15, status: 'ontime', delay: 0, delayDays: 0 },
              { id: 'S4501', name: 'PC선 64K', planStart: 15, planDuration: 55, actStart: 15, actDuration: 30, status: 'delay', delay: 15, delayDays: 5 },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center group/item relative hover:z-30">
                <div className="w-24 flex-shrink-0 pr-4">
                  <div className="font-bold text-sm text-neutral-900">{item.id}</div>
                  <div className="text-[10px] text-neutral-500 truncate">{item.name}</div>
                </div>
                
                {/* Timeline Bar Container */}
                <div className="flex-1 h-8 relative">
                  {/* Visual Background & Bars (Clipped) */}
                  <div className="absolute inset-0 bg-neutral-50 rounded-lg overflow-hidden border border-neutral-100">
                    {/* Plan Bar */}
                    <div 
                      className="absolute top-1 h-2 bg-neutral-200 rounded-full opacity-50"
                      style={{ left: `${item.planStart}%`, width: `${item.planDuration}%` }}
                    ></div>
                    
                    {/* Actual Bar */}
                    <div 
                      className={`absolute top-4 h-3 rounded-full shadow-sm flex items-center justify-end pr-1 text-[9px] text-white font-medium ${
                        item.status === 'delay' ? 'bg-gradient-to-r from-emerald-400 to-red-400' : 'bg-gradient-to-r from-emerald-400 to-emerald-600'
                      }`}
                      style={{ 
                        left: `${item.actStart}%`, 
                        width: `${item.actDuration}%` 
                      }}
                    >
                      {Math.round((item.actDuration / item.planDuration) * 100)}%
                    </div>

                    {/* Delay Indicator */}
                    {item.status === 'delay' && (
                      <div 
                        className="absolute top-4 h-3 bg-red-100 border border-red-200 rounded-r-full flex items-center pl-1"
                        style={{ 
                          left: `${item.actStart + item.actDuration}%`, 
                          width: `${item.delay}%` 
                        }}
                      >
                        <span className="text-[9px] text-red-600 font-bold ml-1">!</span>
                      </div>
                    )}
                  </div>

                  {/* Tooltip (Visible on Hover) */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-[100] hidden group-hover/item:block">
                    <div className="bg-white/95 backdrop-blur-md text-neutral-700 text-xs rounded-xl py-3 px-4 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] border border-neutral-200 w-52 relative">
                      {/* Tooltip Arrow */}
                      <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 border-t border-l border-neutral-200"></div>
                      
                      <div className="font-bold text-neutral-900 mb-2 flex justify-between border-b border-neutral-100 pb-2">
                        <span className="text-emerald-700">{item.id}</span>
                        <span className="text-[10px] text-neutral-500 font-normal">{item.name}</span>
                      </div>
                      
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <span className="text-neutral-500">진행률</span>
                          <span className="font-bold text-neutral-800 bg-neutral-100 px-1.5 py-0.5 rounded">{Math.round((item.actDuration / item.planDuration) * 100)}%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-neutral-500">상태</span>
                          <span className={`px-1.5 py-0.5 rounded font-medium ${
                            item.status === 'delay' 
                              ? 'bg-red-50 text-red-600 border border-red-100' 
                              : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                          }`}>
                            {item.status === 'delay' ? `지연 (+${item.delayDays}일)` : '정상 진행'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-neutral-900">생산량 vs 에너지 사용량 상관관계</h3>
            <p className="text-xs text-neutral-500 mt-1">월별 생산량과 에너지 소비 패턴 분석</p>
          </div>
          <LineChart
            data={productionEnergyData}
            lines={[
              { dataKey: '생산량', name: '생산량 (톤)', color: '#003087' },
              { dataKey: '에너지사용량', name: '에너지 사용량 (TOE)', color: '#00AD1D' },
            ]}
            xAxisKey="month"
            height={280}
            filled
          />
          <div className="mt-5 p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-200/50">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="w-4 h-4 text-emerald-600" />
              <div className="text-xs font-semibold text-neutral-700">상관계수 분석</div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                { label: '생산량-전력', value: '0.87', color: 'emerald' },
                { label: '생산량-가스', value: '0.72', color: 'green' },
                { label: '생산량-유류', value: '0.65', color: 'teal' },
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-white rounded-lg shadow-sm">
                  <div className={`text-lg font-bold text-${item.color}-600`}>{item.value}</div>
                  <div className="text-xs text-neutral-600 mt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-neutral-900">생산량 vs 에너지 비용 추이</h3>
            <p className="text-xs text-neutral-500 mt-1">월별 생산량과 에너지 비용 변화</p>
          </div>
          <BarChart
            data={monthlyCostData}
            bars={[
              { dataKey: '생산량', name: '생산량 (천톤)', color: '#2D8B3E' },
              { dataKey: '에너지비용', name: '에너지 비용 (백만원)', color: '#4A9B6E' },
            ]}
            xAxisKey="month"
            height={280}
          />
          <div className="mt-5 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200/50">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-amber-600" />
              <div className="text-xs font-semibold text-neutral-700">주요 인사이트</div>
            </div>
            <ul className="text-xs text-neutral-700 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                <span>생산량 12% 증가 → 에너지 비용 15% 증가</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                <span>크레인 집중 작업 시 피크전력 20% 상승</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                <span>도장공정 증가로 유틸리티 사용량 증가</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
