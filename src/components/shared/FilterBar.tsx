import React, { useState, useRef, useEffect } from 'react';
import { Calendar, Filter, Building2, LayoutGrid, X, Download, ChevronDown } from 'lucide-react';

interface FilterOption {
  label: string;
  options: string[];
  defaultValue?: string;
}

interface FilterBarProps {
  filters: FilterOption[];
  onFilterChange?: (filterIndex: number, value: string) => void;
}

export function FilterBar({ filters, onFilterChange }: FilterBarProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [selectedValues, setSelectedValues] = useState<{ [key: number]: string }>({});
  const [advancedFilters, setAdvancedFilters] = useState({
    energySource: [] as string[],
    facilityType: [] as string[],
    threshold: 'all',
    alertStatus: 'all',
    efficiency: 'all'
  });

  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (openDropdown !== null) {
        const ref = dropdownRefs.current[openDropdown];
        if (ref && !ref.contains(event.target as Node)) {
          setOpenDropdown(null);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openDropdown]);

  // Initialize selected values with proper defaults
  useEffect(() => {
    const initial: { [key: number]: string } = {};
    filters.forEach((filter, idx) => {
      // Check if filter has "전체 계열사" option
      if (filter.options.includes('전체 계열사')) {
        initial[idx] = '전체 계열사';
      } else {
        initial[idx] = filter.defaultValue || filter.options[0];
      }
    });
    setSelectedValues(initial);
  }, [filters]);

  const getIconForFilter = (index: number) => {
    switch(index) {
      case 1:
        return <Building2 className="w-4 h-4 text-neutral-400" />;
      case 2:
        return <LayoutGrid className="w-4 h-4 text-neutral-400" />;
      default:
        return null;
    }
  };

  const toggleDropdown = (index: number) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const selectOption = (filterIndex: number, option: string) => {
    setSelectedValues({ ...selectedValues, [filterIndex]: option });
    setOpenDropdown(null);
    if (onFilterChange) {
      onFilterChange(filterIndex, option);
    }
  };

  const getFilteredOptions = (filterOptions: string[]) => {
    // For filters with "전체 계열사" or "3사 비교", include "전체 계열사" at the top
    if (filterOptions.includes('전체 계열사') || filterOptions.includes('3사 비교')) {
      return ['전체 계열사', 'HD한국조선해양', 'HD현대삼호', 'HD현대중공업'];
    }
    return filterOptions;
  };

  return (
    <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-5 mb-6 shadow-sm relative z-50">
      <div className="flex items-center justify-between gap-4">
        {/* Left side - Filters */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-br from-neutral-50 to-neutral-100/50 rounded-lg border border-neutral-200/50">
            <Calendar className="w-4 h-4 text-neutral-500" />
          </div>
          
          {filters.map((filter, idx) => (
            <div key={idx} className="flex items-center gap-2 relative z-[100]" ref={(el) => dropdownRefs.current[idx] = el}>
              {getIconForFilter(idx) && (
                <div className="flex items-center gap-2 px-2 py-2 bg-gradient-to-br from-neutral-50 to-neutral-100/50 rounded-lg border border-neutral-200/50">
                  {getIconForFilter(idx)}
                </div>
              )}
              
              {/* Custom Dropdown Button */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown(idx)}
                  className={`border rounded-lg px-4 py-2.5 text-sm bg-white/50 backdrop-blur-sm min-w-[160px] hover:border-[#00AD1D] hover:bg-white focus:border-[#00AD1D] focus:outline-none focus:ring-2 focus:ring-[#00AD1D]/10 transition-all duration-200 cursor-pointer font-medium text-neutral-700 flex items-center justify-between gap-2 ${
                    selectedValues[idx] && selectedValues[idx] !== filter.options[0] && !['전체 계열사', '전체 사업부', '전체 설비'].includes(selectedValues[idx])
                      ? 'border-[#00AD1D] ring-2 ring-[#00AD1D]/10'
                      : 'border-neutral-200'
                  }`}
                >
                  <span>{selectedValues[idx] || filter.options[0]}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openDropdown === idx ? 'rotate-180' : ''}`} />
                </button>

                {/* Custom Dropdown Menu */}
                {openDropdown === idx && (
                  <div className="absolute top-full left-0 mt-2 z-[9999] bg-white/95 backdrop-blur-md border border-neutral-200 rounded-xl shadow-xl w-full overflow-hidden animate-fade-in">
                    {getFilteredOptions(filter.options).map((option) => (
                      <button
                        key={option}
                        onClick={() => selectOption(idx, option)}
                        className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors ${
                          selectedValues[idx] === option
                            ? 'bg-[#00AD1D]/10 text-[#00AD1D]'
                            : 'text-neutral-700 hover:bg-neutral-50'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`flex items-center gap-2 px-4 py-2.5 border rounded-lg text-sm font-medium transition-all duration-200 ${
              isFilterOpen 
                ? 'border-[#00AD1D] text-[#00AD1D] bg-[#00AD1D]/5 shadow-sm shadow-[#00AD1D]/10' 
                : 'border-neutral-200 text-neutral-600 bg-white/50 hover:border-[#00AD1D] hover:text-[#00AD1D] hover:bg-white'
            }`}
          >
            <Filter className="w-4 h-4" />
            <span>상세 필터</span>
          </button>
        </div>
        
        {/* Right side - Export buttons */}
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2.5 border border-neutral-200 rounded-lg text-sm font-medium text-neutral-600 bg-white/50 hover:border-[#00AD1D] hover:text-[#00AD1D] hover:bg-white transition-all duration-200">
            <Download className="w-4 h-4" />
            <span>Excel</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 border border-neutral-200 rounded-lg text-sm font-medium text-neutral-600 bg-white/50 hover:border-[#00AD1D] hover:text-[#00AD1D] hover:bg-white transition-all duration-200">
            <Download className="w-4 h-4" />
            <span>PDF</span>
          </button>
        </div>
      </div>

      {/* Advanced Filter Panel */}
      {isFilterOpen && (
        <div className="mt-5 pt-5 border-t border-neutral-200/50 animate-fade-in">
          <div className="flex items-start justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-neutral-900">상세 필터 옵션</h3>
              <p className="text-xs text-neutral-500 mt-1">필요한 조건을 선택하여 데이터를 필터링하세요</p>
            </div>
            <button 
              onClick={() => setIsFilterOpen(false)}
              className="text-neutral-400 hover:text-neutral-600 transition-colors p-1 hover:bg-neutral-100 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Energy Source Filter */}
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-neutral-700 mb-3 uppercase tracking-wider">
                에너지원
              </label>
              <div className="space-y-2.5">
                {['전력', '도시가스', '유류', '유틸리티', '시운전유'].map((source) => (
                  <label key={source} className="flex items-center gap-3 text-sm text-neutral-700 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded border-neutral-300 text-[#00AD1D] focus:ring-[#00AD1D] focus:ring-offset-0 cursor-pointer transition-all"
                      checked={advancedFilters.energySource.includes(source)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setAdvancedFilters({
                            ...advancedFilters,
                            energySource: [...advancedFilters.energySource, source]
                          });
                        } else {
                          setAdvancedFilters({
                            ...advancedFilters,
                            energySource: advancedFilters.energySource.filter(s => s !== source)
                          });
                        }
                      }}
                    />
                    <span className="group-hover:text-neutral-900 transition-colors">{source}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Facility Type Filter */}
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-neutral-700 mb-3 uppercase tracking-wider">
                설비 유형
              </label>
              <div className="space-y-2.5">
                {['도크', '공장동', '도장설비', '용접설비', '크레인', '사무동'].map((facility) => (
                  <label key={facility} className="flex items-center gap-3 text-sm text-neutral-700 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded border-neutral-300 text-[#00AD1D] focus:ring-[#00AD1D] focus:ring-offset-0 cursor-pointer transition-all"
                      checked={advancedFilters.facilityType.includes(facility)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setAdvancedFilters({
                            ...advancedFilters,
                            facilityType: [...advancedFilters.facilityType, facility]
                          });
                        } else {
                          setAdvancedFilters({
                            ...advancedFilters,
                            facilityType: advancedFilters.facilityType.filter(f => f !== facility)
                          });
                        }
                      }}
                    />
                    <span className="group-hover:text-neutral-900 transition-colors">{facility}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Status Filters */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-2 uppercase tracking-wider">
                  임계값 상태
                </label>
                <select 
                  className="w-full border border-neutral-200 rounded-lg px-4 py-2.5 text-sm bg-white hover:border-[#00AD1D] focus:border-[#00AD1D] focus:outline-none focus:ring-2 focus:ring-[#00AD1D]/10 transition-all cursor-pointer font-medium text-neutral-700"
                  value={advancedFilters.threshold}
                  onChange={(e) => setAdvancedFilters({...advancedFilters, threshold: e.target.value})}
                >
                  <option value="all">전체</option>
                  <option value="exceeded">초과</option>
                  <option value="warning">경고</option>
                  <option value="normal">정상</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-2 uppercase tracking-wider">
                  알림 상태
                </label>
                <select 
                  className="w-full border border-neutral-200 rounded-lg px-4 py-2.5 text-sm bg-white hover:border-[#00AD1D] focus:border-[#00AD1D] focus:outline-none focus:ring-2 focus:ring-[#00AD1D]/10 transition-all cursor-pointer font-medium text-neutral-700"
                  value={advancedFilters.alertStatus}
                  onChange={(e) => setAdvancedFilters({...advancedFilters, alertStatus: e.target.value})}
                >
                  <option value="all">전체</option>
                  <option value="active">활성</option>
                  <option value="resolved">해결됨</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-2 uppercase tracking-wider">
                  효율 등급
                </label>
                <select 
                  className="w-full border border-neutral-200 rounded-lg px-4 py-2.5 text-sm bg-white hover:border-[#00AD1D] focus:border-[#00AD1D] focus:outline-none focus:ring-2 focus:ring-[#00AD1D]/10 transition-all cursor-pointer font-medium text-neutral-700"
                  value={advancedFilters.efficiency}
                  onChange={(e) => setAdvancedFilters({...advancedFilters, efficiency: e.target.value})}
                >
                  <option value="all">전체</option>
                  <option value="high">높음 (90% 이상)</option>
                  <option value="medium">보통 (70-90%)</option>
                  <option value="low">낮음 (70% 미만)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 mt-6 pt-5 border-t border-neutral-200/50">
            <button 
              onClick={() => {
                setAdvancedFilters({
                  energySource: [],
                  facilityType: [],
                  threshold: 'all',
                  alertStatus: 'all',
                  efficiency: 'all'
                });
              }}
              className="px-5 py-2.5 text-sm font-medium text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-all duration-200"
            >
              초기화
            </button>
            <button 
              onClick={() => setIsFilterOpen(false)}
              className="px-6 py-2.5 bg-gradient-to-r from-[#00AD1D] to-[#009618] text-white rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-[#00AD1D]/25 transition-all duration-200"
            >
              필터 적용
            </button>
          </div>
        </div>
      )}
    </div>
  );
}