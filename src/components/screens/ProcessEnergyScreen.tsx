import React, { useState, useMemo } from 'react';
import { FilterBar } from '../shared/FilterBar';
import { BarChart } from '../charts/BarChart';
import { ChevronRight, ChevronDown, Layers, TrendingUp, Activity } from 'lucide-react';

export function ProcessEnergyScreen() {
  const [expandedCompany, setExpandedCompany] = useState<string | null>(null);
  const [expandedProcess, setExpandedProcess] = useState<string | null>(null);
  const [selectedProcesses, setSelectedProcesses] = useState<string[]>(['전체']);
  const [companyFilter, setCompanyFilter] = useState('전체 계열사');
  const [unitFilter, setUnitFilter] = useState('전체 사업부');

  const filters = useMemo(() => [
    { label: '기간', options: ['2026-01-21', '이번 주', '이번 달', '올해', '사용자 정의'] },
    { label: '회사', options: ['전체 계열사', 'HD현대중공업', 'HD한국조선해양', 'HD현대삼호'] },
    { label: '사업부', options: ['전체 사업부', '조선사업부', '엔진기계사업부', '해양에너지사업부', '특수선사업부'] },
  ], []);

  const processEnergyData = [
    { name: '가공', HD현대삼호: 820678, HD한국조선해양: 820678, HD현대중공업: 820686 },
    { name: '조립', HD현대삼호: 750890, HD한국조선해양: 750890, HD현대중공업: 750890 },
    { name: '선행의장', HD현대삼호: 682795, HD한국조선해양: 682795, HD현대중공업: 682800 },
    { name: 'PE', HD현대삼호: 610780, HD한국조선해양: 610780, HD현대중공업: 610775 },
    { name: '선행도장', HD현대삼호: 546650, HD한국조선해양: 546650, HD현대중공업: 546645 },
    { name: '탑재', HD현대삼호: 478760, HD한국조선해양: 478760, HD현대중공업: 478760 },
    { name: '전수', HD현대삼호: 443055, HD한국조선해양: 443055, HD현대중공업: 443060 },
    { name: '후행의장', HD현대삼호: 376465, HD한국조선해양: 376465, HD현대중공업: 376460 },
    { name: '시운전', HD현대삼호: 304345, HD한국조선해양: 304345, HD현대중공업: 304345 },
  ];

  const processCostData = [
    { name: '가공', 전력: 23.4, 도시가스: 18.7, 유류: 12.3, 유틸리티: 5.6, 시운전유: 3.2 },
    { name: '조립', 전력: 21.5, 도시가스: 17.2, 유류: 11.3, 유틸리티: 4.8, 시운전유: 2.9 },
    { name: '선행의장', 전력: 19.8, 도시가스: 15.6, 유류: 10.2, 유틸리티: 4.3, 시운전유: 2.5 },
    { name: 'PE', 전력: 17.6, 도시가스: 13.9, 유류: 9.1, 유틸리티: 4.0, 시운전유: 2.2 },
    { name: '선행도장', 전력: 15.8, 도시가스: 12.5, 유류: 8.2, 유틸리티: 3.4, 시운전유: 2.0 },
    { name: '탑재', 전력: 13.9, 도시가스: 11.0, 유류: 7.2, 유틸리티: 2.9, 시운전유: 1.8 },
    { name: '전수', 전력: 12.5, 도시가스: 9.8, 유류: 6.5, 유틸리티: 2.6, 시운전유: 1.5 },
    { name: '후행의장', 전력: 11.2, 도시가스: 8.9, 유류: 5.8, 유틸리티: 2.3, 시운전유: 1.3 },
    { name: '시운전', 전력: 9.8, 도시가스: 7.8, 유류: 5.1, 유틸리티: 2.0, 시운전유: 1.1 },
  ];

  const processes = ['전체', '가공', '조립', '선행의장', 'PE', '선행도장', '탑재', '전수', '후행의장', '시운전'];

  const toggleProcess = (process: string) => {
    if (process === '전체') {
      setSelectedProcesses(['전체']);
      return;
    }

    let newSelection = [...selectedProcesses];
    
    // If "All" was selected, remove it
    if (newSelection.includes('전체')) {
      newSelection = [];
    }

    if (newSelection.includes(process)) {
      newSelection = newSelection.filter(p => p !== process);
    } else {
      newSelection.push(process);
    }

    // If nothing selected, revert to "All"
    if (newSelection.length === 0) {
      newSelection = ['전체'];
    }

    setSelectedProcesses(newSelection);
  };

  const getFilteredChartData = (data: any[]) => {
    if (selectedProcesses.includes('전체')) return data;
    return data.filter(item => selectedProcesses.includes(item.name));
  };

  return (
    <div className="p-8 bg-gradient-to-br from-neutral-50 via-white to-neutral-50 relative">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl shadow-lg">
            <Layers className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">공정별 에너지 분석</h2>
            <p className="text-sm text-neutral-600 mt-0.5">조선 공정별 에너지 소비 및 비용 상세 분석</p>
          </div>
        </div>
      </div>

      <FilterBar
        filters={filters}
        onFilterChange={(idx, val) => {
          if (idx === 1) {
            setCompanyFilter(val);
            if (val !== '전체 계열사') {
              setExpandedCompany(val);
            } else {
              setExpandedCompany(null);
            }
          } else if (idx === 2) {
            setUnitFilter(val);
          }
        }}
      />

      {/* Process Selection */}
      <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-5 h-5 text-emerald-600" />
          <h3 className="font-semibold text-neutral-900">공정 선택</h3>
        </div>
        <div className="flex gap-2 flex-wrap">
          {processes.map((process) => {
            const isSelected = selectedProcesses.includes(process);
            return (
              <button
                key={process}
                onClick={() => toggleProcess(process)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isSelected
                    ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg shadow-emerald-500/25'
                    : 'bg-white text-neutral-700 border border-neutral-200 hover:border-emerald-500 hover:text-emerald-600 hover:shadow-md'
                }`}
              >
                {process}
              </button>
            );
          })}
        </div>
      </div>

      {/* Process Energy Matrix Table */}
      <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl shadow-lg mb-6 overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200/50 bg-gradient-to-r from-neutral-50 to-white">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <h3 className="font-semibold text-neutral-900">공정별 에너지 사용량 및 비용 매트릭스</h3>
          </div>
          <p className="text-xs text-neutral-500 mt-1">각 공정별 에너지원별 상세 사용량 및 비용 분석</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ tableLayout: 'fixed' }}>
            <thead>
              <tr className="border-b border-neutral-200 bg-gradient-to-r from-neutral-50 to-neutral-100/50">
                <th rowSpan={2} className="px-4 py-3 text-center font-semibold text-neutral-700 sticky left-0 bg-neutral-50 border-r border-neutral-200" style={{ width: '14%' }}>
                  계열사 / 공정
                </th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700 border-r border-neutral-200" colSpan={2}>
                  전력
                </th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700 border-r border-neutral-200" colSpan={2}>
                  도시가스
                </th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700 border-r border-neutral-200" colSpan={2}>
                  유류
                </th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700 border-r border-neutral-200" colSpan={2}>
                  유틸리티
                </th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700 border-r border-neutral-200" colSpan={2}>
                  시운전유
                </th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700" colSpan={2}>
                  합계
                </th>
              </tr>
              <tr className="border-b border-neutral-200 bg-neutral-50/50">
                <th className="px-4 py-2 text-center text-xs font-medium text-neutral-600">사용량</th>
                <th className="px-4 py-2 text-center text-xs font-medium text-neutral-600 border-r border-neutral-200">비용</th>
                <th className="px-4 py-2 text-center text-xs font-medium text-neutral-600">사용량</th>
                <th className="px-4 py-2 text-center text-xs font-medium text-neutral-600 border-r border-neutral-200">비용</th>
                <th className="px-4 py-2 text-center text-xs font-medium text-neutral-600">사용량</th>
                <th className="px-4 py-2 text-center text-xs font-medium text-neutral-600 border-r border-neutral-200">비용</th>
                <th className="px-4 py-2 text-center text-xs font-medium text-neutral-600">사용량</th>
                <th className="px-4 py-2 text-center text-xs font-medium text-neutral-600 border-r border-neutral-200">비용</th>
                <th className="px-4 py-2 text-center text-xs font-medium text-neutral-600">사용량</th>
                <th className="px-4 py-2 text-center text-xs font-medium text-neutral-600 border-r border-neutral-200">비용</th>
                <th className="px-4 py-2 text-center text-xs font-medium text-neutral-600">사용량</th>
                <th className="px-4 py-2 text-center text-xs font-medium text-neutral-600">비용</th>
              </tr>
            </thead>
            <tbody>
              {[
                { 
                  name: 'HD현대삼호',
                  color: '#003087',
                  gradient: 'from-blue-600 to-blue-800',
                  processes: [
                    { name: '가공', sub: ['플라즈마 절단', '레이저 절단', '가스 절단'] },
                    { name: '조립', sub: ['소조립', '중조립', '대조립'] },
                    { name: '선행의장', sub: ['자동용접', '수동용접', '로봇용접'] },
                    { name: 'PE', sub: ['샌드블라스팅', '1차도장', '2차도장'] },
                    { name: '선행도장', sub: ['선체의장', '기관의장', '전기의장'] },
                    { name: '탑재', sub: ['블록탑재', '크레인작업'] },
                    { name: '전수', sub: ['블록탑재', '크레인작업'] },
                    { name: '후행의장', sub: ['블록탑재', '크레인작업'] },
                  ]
                },
                { 
                  name: 'HD한국조선해양',
                  color: '#008233',
                  gradient: 'from-green-600 to-emerald-700',
                  processes: [
                    { name: '가공', sub: ['플라즈마 절단', '레이저 절단', '가스 절단'] },
                    { name: '조립', sub: ['소조립', '중조립', '대조립'] },
                    { name: '선행의장', sub: ['자동용접', '수동용접', '로봇용접'] },
                    { name: 'PE', sub: ['샌드블라스팅', '1차도장', '2차도장'] },
                    { name: '선행도장', sub: ['선체의장', '기관의장', '전기의장'] },
                    { name: '탑재', sub: ['블록탑재', '크레인작업'] },
                    { name: '전수', sub: ['블록탑재', '크레인작업'] },
                    { name: '후행의장', sub: ['블록탑재', '크레인작업'] },
                  ]
                },
                { 
                  name: 'HD현대중공업',
                  color: '#00AD1D',
                  gradient: 'from-emerald-500 to-green-600',
                  processes: [
                    { name: '가공', sub: ['플라즈마 절단', '레이저 절단', '가스 절단'] },
                    { name: '조립', sub: ['소조립', '중조립', '대조립'] },
                    { name: '선행의장', sub: ['자동용접', '수동용접', '로봇용접'] },
                    { name: 'PE', sub: ['샌드블라스팅', '1차도장', '2차도장'] },
                    { name: '선행도장', sub: ['선체의장', '기관의장', '전기의장'] },
                    { name: '탑재', sub: ['블록탑재', '크레인작업'] },
                    { name: '전수', sub: ['블록탑재', '크레인작업'] },
                    { name: '후행의장', sub: ['블록탑재', '크레인작업'] },
                  ]
                },
              ]
              .filter(company => {
                if (companyFilter !== '전체 계열사' && company.name !== companyFilter) return false;
                if (unitFilter !== '전체 사업부' && unitFilter !== '조선사업부') return false;
                return true;
              })
              .flatMap((company, companyIndex, companiesArray) => {
                const isCompanyExpanded = expandedCompany === company.name;
                const isLastCompany = companyIndex === companiesArray.length - 1;
                
                // Company header row
                const companyRow = (
                  <tr 
                    key={company.name}
                    className={`${isLastCompany && !isCompanyExpanded ? 'border-b-2 border-emerald-500' : 'border-b-2 border-neutral-300'} hover:bg-blue-50/30 cursor-pointer transition-colors group bg-neutral-100/50`}
                    onClick={() => setExpandedCompany(isCompanyExpanded ? null : company.name)}
                  >
                    <td className="px-4 py-4 font-bold text-neutral-900 sticky left-0 bg-neutral-100/50 group-hover:bg-blue-50/30 border-r border-neutral-200 transition-colors">
                      <div className="flex items-center gap-2">
                        {isCompanyExpanded ? (
                          <ChevronDown className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-emerald-600" />
                        )}
                        {company.name}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center font-semibold text-neutral-800 group-hover:bg-blue-50/30 transition-colors">820,678 TJ</td>
                    <td className="px-4 py-4 text-center font-semibold text-neutral-800 border-r border-neutral-200 group-hover:bg-blue-50/30 transition-colors">78.4억원</td>
                    <td className="px-4 py-4 text-center font-semibold text-neutral-800 group-hover:bg-blue-50/30 transition-colors">523,234 TJ</td>
                    <td className="px-4 py-4 text-center font-semibold text-neutral-800 border-r border-neutral-200 group-hover:bg-blue-50/30 transition-colors">62.7억원</td>
                    <td className="px-4 py-4 text-center font-semibold text-neutral-800 group-hover:bg-blue-50/30 transition-colors">299,456 TJ</td>
                    <td className="px-4 py-4 text-center font-semibold text-neutral-800 border-r border-neutral-200 group-hover:bg-blue-50/30 transition-colors">41.3억원</td>
                    <td className="px-4 py-4 text-center font-semibold text-neutral-800 group-hover:bg-blue-50/30 transition-colors">153,678 TJ</td>
                    <td className="px-4 py-4 text-center font-semibold text-neutral-800 border-r border-neutral-200 group-hover:bg-blue-50/30 transition-colors">18.9억원</td>
                    <td className="px-4 py-4 text-center font-semibold text-neutral-800 group-hover:bg-blue-50/30 transition-colors">78,456 TJ</td>
                    <td className="px-4 py-4 text-center font-semibold text-neutral-800 border-r border-neutral-200 group-hover:bg-blue-50/30 transition-colors">9.8억원</td>
                    <td className="px-4 py-4 text-center font-bold text-neutral-900 group-hover:bg-blue-50/30 transition-colors">1,875,502 TJ</td>
                    <td className="px-4 py-4 text-center font-bold text-neutral-900 group-hover:bg-blue-50/30 transition-colors">211.1억원</td>
                  </tr>
                );
                
                // Filter processes based on selection
                const filteredProcesses = selectedProcesses.includes('전체')
                  ? company.processes
                  : company.processes.filter(p => selectedProcesses.includes(p.name));

                // Process rows (only show if company is expanded)
                const processRows = isCompanyExpanded ? filteredProcesses.flatMap((process, processIdx) => {
                  const isProcessExpanded = expandedProcess === `${company.name}-${process.name}`;
                  const isLastProcess = processIdx === filteredProcesses.length - 1;
                  
                  const processRow = (
                    <tr 
                      key={`${company.name}-${process.name}`}
                      className={`border-b border-neutral-200 hover:bg-emerald-50/30 cursor-pointer transition-colors group ${isLastProcess && !isProcessExpanded ? 'border-b-2 border-b-emerald-500' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedProcess(isProcessExpanded ? null : `${company.name}-${process.name}`);
                      }}
                    >
                      <td className="px-4 py-3 font-semibold text-neutral-900 sticky left-0 bg-white group-hover:bg-emerald-50/30 border-r border-neutral-200 pl-8 transition-colors">
                        <div className="flex items-center gap-2">
                          {isProcessExpanded ? (
                            <ChevronDown className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-emerald-600" />
                          )}
                          {process.name}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center text-neutral-700 group-hover:bg-emerald-50/30 transition-colors">245,678 TJ</td>
                      <td className="px-4 py-3 text-center text-neutral-700 border-r border-neutral-200 group-hover:bg-emerald-50/30 transition-colors">23.4억원</td>
                      <td className="px-4 py-3 text-center text-neutral-700 group-hover:bg-emerald-50/30 transition-colors">156,234 TJ</td>
                      <td className="px-4 py-3 text-center text-neutral-700 border-r border-neutral-200 group-hover:bg-emerald-50/30 transition-colors">18.7억원</td>
                      <td className="px-4 py-3 text-center text-neutral-700 group-hover:bg-emerald-50/30 transition-colors">89,456 TJ</td>
                      <td className="px-4 py-3 text-center text-neutral-700 border-r border-neutral-200 group-hover:bg-emerald-50/30 transition-colors">12.3억원</td>
                      <td className="px-4 py-3 text-center text-neutral-700 group-hover:bg-emerald-50/30 transition-colors">45,678 TJ</td>
                      <td className="px-4 py-3 text-center text-neutral-700 border-r border-neutral-200 group-hover:bg-emerald-50/30 transition-colors">5.6억원</td>
                      <td className="px-4 py-3 text-center text-neutral-700 group-hover:bg-emerald-50/30 transition-colors">23,456 TJ</td>
                      <td className="px-4 py-3 text-center text-neutral-700 border-r border-neutral-200 group-hover:bg-emerald-50/30 transition-colors">5.6억원</td>
                      <td className="px-4 py-3 text-center font-semibold text-neutral-900 group-hover:bg-emerald-50/30 transition-colors">560,502 TJ</td>
                      <td className="px-4 py-3 text-center font-semibold text-neutral-900 group-hover:bg-emerald-50/30 transition-colors">65.6억원</td>
                    </tr>
                  );
                  
                  const subProcessRows = isProcessExpanded ? process.sub.map((subProcess, subIdx) => {
                    const isLastSubProcess = subIdx === process.sub.length - 1;
                    
                    return (
                      <tr 
                        key={`${company.name}-${process.name}-${subProcess}`} 
                        className={`border-b border-neutral-100 bg-emerald-50/20 hover:bg-emerald-50/40 transition-colors group ${isLastSubProcess && isLastProcess ? 'border-b-2 border-b-emerald-500' : ''}`}
                      >
                        <td className="px-4 py-2.5 text-sm text-neutral-700 sticky left-0 bg-emerald-50/20 group-hover:bg-emerald-50/40 border-r border-neutral-200 pl-16 transition-colors">
                          <span className="text-neutral-500">└</span> {subProcess}
                        </td>
                        <td className="px-4 py-2.5 text-center text-sm text-neutral-600 group-hover:bg-emerald-50/40 transition-colors">82,234 TJ</td>
                        <td className="px-4 py-2.5 text-center text-sm text-neutral-600 border-r border-neutral-200 group-hover:bg-emerald-50/40 transition-colors">7.8억원</td>
                        <td className="px-4 py-2.5 text-center text-sm text-neutral-600 group-hover:bg-emerald-50/40 transition-colors">52,078 TJ</td>
                        <td className="px-4 py-2.5 text-center text-sm text-neutral-600 border-r border-neutral-200 group-hover:bg-emerald-50/40 transition-colors">6.2억원</td>
                        <td className="px-4 py-2.5 text-center text-sm text-neutral-600 group-hover:bg-emerald-50/40 transition-colors">29,819 TJ</td>
                        <td className="px-4 py-2.5 text-center text-sm text-neutral-600 border-r border-neutral-200 group-hover:bg-emerald-50/40 transition-colors">4.1억원</td>
                        <td className="px-4 py-2.5 text-center text-sm text-neutral-600 group-hover:bg-emerald-50/40 transition-colors">15,226 TJ</td>
                        <td className="px-4 py-2.5 text-center text-sm text-neutral-600 border-r border-neutral-200 group-hover:bg-emerald-50/40 transition-colors">1.9억원</td>
                        <td className="px-4 py-2.5 text-center text-sm text-neutral-600 group-hover:bg-emerald-50/40 transition-colors">11,226 TJ</td>
                        <td className="px-4 py-2.5 text-center text-sm text-neutral-600 border-r border-neutral-200 group-hover:bg-emerald-50/40 transition-colors">1.9억원</td>
                        <td className="px-4 py-2.5 text-center text-sm font-medium text-neutral-700 group-hover:bg-emerald-50/40 transition-colors">190,583 TJ</td>
                        <td className="px-4 py-2.5 text-center text-sm font-medium text-neutral-700 group-hover:bg-emerald-50/40 transition-colors">21.9억원</td>
                      </tr>
                    );
                  }) : [];
                  
                  return [processRow, ...subProcessRows];
                }) : [];
                
                return [companyRow, ...processRows];
              })}
              <tr className="border-t-2 border-emerald-500 bg-gradient-to-r from-emerald-50 to-green-50 font-semibold">
                <td className="px-4 py-3 text-center sticky left-0 bg-gradient-to-r from-emerald-50 to-green-50 border-r border-emerald-200">합계</td>
                <td className="px-4 py-3 text-center text-neutral-900">1,286,946 TJ</td>
                <td className="px-4 py-3 text-center text-neutral-900 border-r border-emerald-200">125.8억원</td>
                <td className="px-4 py-3 text-center text-neutral-900">817,390 TJ</td>
                <td className="px-4 py-3 text-center text-neutral-900 border-r border-emerald-200">95.4억원</td>
                <td className="px-4 py-3 text-center text-neutral-900">435,146 TJ</td>
                <td className="px-4 py-3 text-center text-neutral-900 border-r border-emerald-200">58.7억원</td>
                <td className="px-4 py-3 text-center text-neutral-900">198,479 TJ</td>
                <td className="px-4 py-3 text-center text-neutral-900 border-r border-emerald-200">24.5억원</td>
                <td className="px-4 py-3 text-center text-neutral-900">118,479 TJ</td>
                <td className="px-4 py-3 text-center text-neutral-900 border-r border-emerald-200">24.5억원</td>
                <td className="px-4 py-3 text-center font-bold text-emerald-700">2,737,961 TJ</td>
                <td className="px-4 py-3 text-center font-bold text-emerald-700">329.0억원</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-neutral-900">공정별 에너지 비중</h3>
            <p className="text-xs text-neutral-500 mt-1">TJ 기준 사용량 비교 (회사별)</p>
          </div>
          <BarChart
            data={getFilteredChartData(processEnergyData).filter(() => unitFilter === '전체 사업부' || unitFilter === '조선사업부')}
            bars={[
              { dataKey: 'HD현대삼호', name: 'HD현대삼호', color: '#003087' },
              { dataKey: 'HD한국조선해양', name: 'HD한국조선해양', color: '#008233' },
              { dataKey: 'HD현대중공업', name: 'HD현대중공업', color: '#00AD1D' },
            ].filter(bar => companyFilter === '전체 계열사' || bar.name === companyFilter)}
            xAxisKey="name"
            height={300}
            stacked
          />
        </div>

        <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-neutral-900">공정별 비용 분포</h3>
            <p className="text-xs text-neutral-500 mt-1">에너지원별 비용 구성 (억원)</p>
          </div>
          <BarChart
            data={getFilteredChartData(processCostData).filter(() => unitFilter === '전체 사업부' || unitFilter === '조선사업부')}
            bars={[
              { dataKey: '전력', name: '전력', color: '#2D8B3E' },
              { dataKey: '도시가스', name: '도시가스', color: '#4A9B6E' },
              { dataKey: '유류', name: '유류', color: '#6BAA8E' },
              { dataKey: '유틸리티', name: '유틸리티', color: '#8BBAA3' },
              { dataKey: '시운전유', name: '시운전유', color: '#A8C9B8' },
            ]}
            xAxisKey="name"
            height={300}
            stacked
          />
        </div>
      </div>
    </div>
  );
}