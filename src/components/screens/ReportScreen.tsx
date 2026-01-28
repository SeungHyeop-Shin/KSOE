import React from 'react';
import { FileText, Download, CheckCircle, Clock, XCircle, BarChart3, Sparkles } from 'lucide-react';

export function ReportScreen() {
  return (
    <div className="p-8 bg-gradient-to-br from-neutral-50 via-white to-neutral-50 relative">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-xl shadow-lg">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">리포트 & 다운로드</h2>
            <p className="text-sm text-neutral-600 mt-0.5">정기 리포트 생성 및 데이터 내보내기</p>
          </div>
        </div>
      </div>

      {/* Report Templates */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {[
          {
            title: '월간 에너지 리포트',
            icon: BarChart3,
            items: ['3사 통합 에너지 사용량', '에너지원별 소비 및 비용', '월별 비교 분석', '주요 KPI 및 트렌드'],
            gradient: 'from-blue-50 to-cyan-50',
            iconGradient: 'from-blue-500 to-cyan-600',
            border: 'border-blue-200/50'
          },
          {
            title: '공정별 분석 리포트',
            icon: BarChart3,
            items: ['공정별 에너지 사용 패턴', '원단위 분석', '효율성 평가', '개선 권고사항'],
            gradient: 'from-emerald-50 to-green-50',
            iconGradient: 'from-emerald-500 to-green-600',
            border: 'border-emerald-200/50'
          },
          {
            title: 'AI 인사이트 리포트',
            icon: Sparkles,
            items: ['비용 증감 근본 원인 분석', '절감 기회 도출', '예측 분석 및 알람', '조치 권고안'],
            gradient: 'from-purple-50 to-violet-50',
            iconGradient: 'from-purple-500 to-violet-600',
            border: 'border-purple-200/50'
          },
        ].map((report, idx) => (
          <div key={idx} className={`bg-gradient-to-br ${report.gradient} border ${report.border} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all`}>
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2.5 bg-gradient-to-br ${report.iconGradient} rounded-xl shadow-md`}>
                <report.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-neutral-900">{report.title}</h3>
            </div>
            <div className="space-y-3 mb-5">
              <div className="p-4 bg-white rounded-xl border border-neutral-200/50 shadow-sm">
                <div className="text-sm font-semibold text-neutral-900 mb-2">포함 내용</div>
                <div className="text-xs text-neutral-700 space-y-1.5">
                  {report.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-emerald-500 mt-0.5">•</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <button className={`w-full px-4 py-3 bg-gradient-to-r ${report.iconGradient} text-white text-sm font-medium rounded-xl flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all`}>
              <FileText className="w-4 h-4" />
              {idx === 2 ? 'AI 리포트 생성' : '리포트 생성'}
            </button>
          </div>
        ))}
      </div>

      {/* Data Export */}
      <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-6 shadow-lg mb-6">
        <div className="flex items-center gap-2 mb-5">
          <Download className="w-5 h-5 text-emerald-600" />
          <h3 className="font-semibold text-neutral-900">데이터 내보내기</h3>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {[
            { title: '에너지 사용량 데이터', desc: '기간별, 회사별, 공정별' },
            { title: '비용 분석 데이터', desc: '에너지원별 비용 상세' },
            { title: '생산 스케줄', desc: '사업부별 생산 일정 및 실적' },
            { title: '원자재 시세', desc: '시계열 데이터' },
          ].map((item, idx) => (
            <div key={idx} className="p-5 bg-gradient-to-br from-neutral-50 to-white border border-neutral-200 rounded-xl hover:shadow-md transition-all group">
              <div className="text-sm font-semibold text-neutral-900 mb-2 group-hover:text-emerald-600 transition-colors">{item.title}</div>
              <div className="text-xs text-neutral-600 mb-4">{item.desc}</div>
              <button className="w-full px-3 py-2 bg-white border border-neutral-200 rounded-lg text-sm hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow-md">
                <Download className="w-3.5 h-3.5" />
                Excel
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Report History */}
      <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200/50 bg-gradient-to-r from-neutral-50 to-white">
          <h3 className="font-semibold text-neutral-900">리포트 이력 및 승인 현황</h3>
          <p className="text-xs text-neutral-500 mt-1">생성된 리포트 목록 및 다운로드</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-200 bg-gradient-to-r from-neutral-50 to-neutral-100/50">
                <th className="px-4 py-3 text-left font-semibold text-neutral-700">리포트명</th>
                <th className="px-4 py-3 text-left font-semibold text-neutral-700">유형</th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700">생성일시</th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700">대상기간</th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700">생성자</th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700">승인상태</th>
                <th className="px-4 py-3 text-center font-semibold text-neutral-700">다운로드</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['2026년 1월 월간 에너지 리포트', '월간 리포트', '2026-01-15 14:30', '2026-01', '김에너지', 'approved', 'PDF / XLS'],
                ['HD현대중공업 공정별 분석 리포트', '공정 분석', '2026-01-10 09:15', '2025-12', '박분석', 'approved', 'PDF / XLS'],
                ['AI 인사이트 리포트 - 비용증감', 'AI 리포트', '2026-01-08 16:20', '2025-12', 'AI Agent', 'approved', 'PDF'],
                ['2025년 4분기 종합 리포트', '분기 리포트', '2026-01-05 11:00', '2025 Q4', '이관리', 'pending', 'PDF / XLS'],
                ['HD한국조선해양 피크전력 분석', '특별 분석', '2025-12-28 10:45', '2025-12', '최전력', 'rejected', 'PDF'],
                ['3사 통합 연간 리포트 2025', '연간 리포트', '2025-12-20 15:30', '2025', '정종합', 'approved', 'PDF / XLS'],
              ].map((row, idx) => {
                let statusIcon;
                let statusText;
                let statusBg;
                let statusColor;

                if (row[5] === 'approved') {
                  statusIcon = <CheckCircle className="w-4 h-4" />;
                  statusText = '승��';
                  statusBg = 'bg-emerald-50';
                  statusColor = 'text-emerald-700';
                } else if (row[5] === 'pending') {
                  statusIcon = <Clock className="w-4 h-4" />;
                  statusText = '대기';
                  statusBg = 'bg-amber-50';
                  statusColor = 'text-amber-700';
                } else {
                  statusIcon = <XCircle className="w-4 h-4" />;
                  statusText = '반려';
                  statusBg = 'bg-red-50';
                  statusColor = 'text-red-700';
                }

                return (
                  <tr key={idx} className="border-b border-neutral-200 hover:bg-neutral-50/50 transition-colors">
                    <td className="px-4 py-3.5 text-neutral-800 font-medium">{row[0]}</td>
                    <td className="px-4 py-3.5 text-neutral-700">
                      <span className="px-2.5 py-1 bg-neutral-100 text-xs rounded-lg font-medium">{row[1]}</span>
                    </td>
                    <td className="px-4 py-3.5 text-center text-neutral-600 text-xs">{row[2]}</td>
                    <td className="px-4 py-3.5 text-center text-neutral-700 font-mono text-xs">{row[3]}</td>
                    <td className="px-4 py-3.5 text-center text-neutral-700">{row[4]}</td>
                    <td className="px-4 py-3.5">
                      <div className={`flex items-center justify-center gap-2 ${statusBg} ${statusColor} px-3 py-1.5 rounded-lg mx-auto w-fit font-medium`}>
                        {statusIcon}
                        <span className="text-xs">{statusText}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      {row[5] === 'approved' ? (
                        <div className="flex items-center justify-center gap-2">
                          {row[6].split(' / ').map((format, fIdx) => (
                            <button
                              key={fIdx}
                              className="px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-green-600 text-white text-xs font-medium rounded-lg hover:from-emerald-600 hover:to-green-700 transition-all shadow-sm hover:shadow-md"
                            >
                              {format}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <span className="text-xs text-neutral-400">-</span>
                      )}
                    </td>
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