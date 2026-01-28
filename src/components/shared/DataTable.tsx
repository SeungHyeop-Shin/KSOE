import React from 'react';

interface DataTableProps {
  headers: string[];
  rows: (string | number)[][];
  caption?: string;
  multiLevelHeader?: boolean; // 2단 헤더 사용 여부
}

export function DataTable({ headers, rows, caption, multiLevelHeader = false }: DataTableProps) {
  if (multiLevelHeader) {
    // 2단 헤더 구조 (공정별 분석 스타일)
    return (
      <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
        {caption && (
          <div className="px-6 pt-6 pb-3 border-b border-neutral-200/50 bg-gradient-to-r from-neutral-50 to-white">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-neutral-900">{caption}</h3>
            </div>
            <p className="text-xs text-neutral-500 mt-1">각 공정별 에너지원별 상세 사용량 및 비용 분석</p>
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-200 bg-gradient-to-r from-neutral-50 to-neutral-100/50">
                <th className="px-4 py-3 text-left font-semibold text-neutral-700 sticky left-0 bg-neutral-50 border-r border-neutral-200">
                  공정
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
                  스팀
                </th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700" colSpan={2}>
                  합계
                </th>
              </tr>
              <tr className="border-b border-neutral-200 bg-neutral-50/50">
                <th className="px-4 py-2 text-left text-xs font-medium text-neutral-600 sticky left-0 bg-neutral-50/50 border-r border-neutral-200">
                  -
                </th>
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
              {rows.map((row, rowIdx) => {
                const isTotal = String(row[0]).includes('합계');
                
                return (
                  <tr 
                    key={rowIdx} 
                    className={`
                      border-b border-neutral-200 last:border-b-0
                      ${isTotal ? 'border-t-2 border-emerald-500 bg-gradient-to-r from-emerald-50 to-green-50 font-semibold' : 'hover:bg-emerald-50/30'}
                      transition-colors
                    `}
                  >
                    {row.map((cell, cellIdx) => {
                      const cellStr = String(cell);
                      
                      let cellClass = 'px-4 py-3';
                      
                      // 첫 번째 열 (공정명)
                      if (cellIdx === 0) {
                        cellClass += ` ${isTotal ? 'sticky left-0 bg-gradient-to-r from-emerald-50 to-green-50 border-r border-emerald-200 font-bold text-neutral-900' : 'font-semibold text-neutral-900 sticky left-0 bg-white border-r border-neutral-200'}`;
                      } 
                      // 합계 행 스타일링
                      else if (isTotal) {
                        if (cellIdx === row.length - 2 || cellIdx === row.length - 1) {
                          // 마지막 합계 열 강조
                          cellClass += ' font-bold text-emerald-700 text-center';
                        } else {
                          cellClass += ' text-neutral-900 text-center';
                        }
                      } 
                      // 일반 데이터
                      else {
                        if (cellIdx === row.length - 2 || cellIdx === row.length - 1) {
                          // 합계 컬럼 강조
                          cellClass += ' font-semibold text-neutral-900 text-center';
                        } else {
                          cellClass += ' text-neutral-700 text-center';
                        }
                      }
                      
                      // 구분선 추가 (에너지원 사이)
                      if ([2, 4, 6, 8].includes(cellIdx)) {
                        cellClass += ' border-r border-neutral-200';
                      }
                      
                      return (
                        <td key={cellIdx} className={cellClass}>
                          {cell}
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
    );
  }
  
  // 기본 단일 헤더 구조 (기존 스타일)
  return (
    <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
      {caption && (
        <div className="px-6 pt-6 pb-3">
          <h3 className="text-lg font-semibold text-neutral-900 mb-1">{caption}</h3>
          <p className="text-xs text-neutral-500">각 항목별 상세 사용량 및 전년 대비 증감율 분석</p>
        </div>
      )}
      <div className="overflow-x-auto px-6 pb-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-neutral-50 border-y border-neutral-200">
              {headers.map((header, idx) => (
                <th key={idx} className="px-4 py-3 text-center font-semibold text-neutral-700 border-r border-neutral-200 last:border-r-0">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white">
            {rows.map((row, rowIdx) => {
              const isTotal = String(row[0]).includes('합계');
              
              return (
                <tr 
                  key={rowIdx} 
                  className={`
                    border-b border-neutral-200 last:border-b-0
                    ${isTotal ? 'bg-emerald-50/60' : 'hover:bg-neutral-50/50'}
                    transition-colors
                  `}
                >
                  {row.map((cell, cellIdx) => {
                    const cellStr = String(cell);
                    const isPercentage = cellStr.includes('%');
                    const isPositive = cellStr.startsWith('+');
                    const isNegative = cellStr.startsWith('-') && !cellStr.includes('TOE');
                    
                    let cellClass = 'px-4 py-3 border-r border-neutral-200 last:border-r-0';
                    
                    // 첫 번째 열 (에너지원명) - 배경색 추가
                    if (cellIdx === 0) {
                      cellClass += ` ${isTotal ? 'bg-emerald-100/60 font-bold text-neutral-900 text-center' : 'bg-neutral-50/50 font-medium text-neutral-900 text-center'}`;
                    } 
                    // 합계 행 스타일링
                    else if (isTotal) {
                      cellClass += ' font-bold text-neutral-900 text-center';
                    } 
                    // 일반 데이터
                    else {
                      cellClass += ' text-neutral-700 text-center';
                    }
                    
                    // YoY 증감률 색상 코딩
                    if (isPercentage && !isTotal) {
                      if (isPositive) {
                        cellClass += ' text-red-600 font-semibold';
                      } else if (isNegative) {
                        cellClass += ' text-emerald-600 font-semibold';
                      }
                    }
                    
                    return (
                      <td key={cellIdx} className={cellClass}>
                        {cell}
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
  );
}
