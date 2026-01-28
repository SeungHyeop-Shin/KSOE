import React, { useState } from 'react';
import { Send, Sparkles, FileText, BookOpen, Zap, Settings, TrendingUp } from 'lucide-react';

export function AIAgentScreen() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: '안녕하세요. HD현대 에너지 분석 AI 에이전트입니다. 에너지 사용량, 비용 분석, 최적화 방안 등에 대해 질문해주세요.',
    },
  ]);

  const suggestedPrompts = [
    '이번 달 에너지 비용 증가 원인을 분석해줘',
    '현대중공업 크레인 가동 최적화 방안을 제안해줘',
    '피크전력 관리 개선 방안은?',
    '도시가스 단가 상승 영향을 분석해줘',
    '지난 3개월 원단위 KPI 트렌드 분석',
    '재생에너지 도입 효과 분석 리포트 작성',
  ];

  return (
    <div className="p-8 bg-gradient-to-br from-neutral-50 via-white to-neutral-50 h-full flex flex-col relative">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-gradient-to-br from-violet-600 to-purple-700 rounded-xl shadow-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">AI 분석 에이전트 (Insight Copilot)</h2>
            <p className="text-sm text-neutral-600 mt-0.5">RAG 기반 AI 에이전트로 에너지 데이터 분석 및 인사이트 도출</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Chat Area */}
        <div className="col-span-2 flex flex-col bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl shadow-lg overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message, idx) => (
              <div
                key={idx}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white'
                      : 'bg-gradient-to-br from-neutral-50 to-white border border-neutral-200'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="flex items-center gap-2 mb-3">
                      <div className="p-1.5 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg">
                        <Sparkles className="w-3.5 h-3.5 text-white" />
                      </div>
                      <span className="text-xs font-semibold text-neutral-700">AI Agent</span>
                    </div>
                  )}
                  <div className="text-sm">{message.content}</div>
                </div>
              </div>
            ))}

            {/* Example AI Response */}
            <div className="flex justify-start">
              <div className="max-w-[80%] bg-gradient-to-br from-neutral-50 to-white border border-neutral-200 p-4 rounded-2xl shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg">
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-xs font-semibold text-neutral-700">AI Agent</span>
                </div>
                <div className="text-sm space-y-3">
                  <div>
                    <p className="font-semibold mb-2 text-neutral-900">근본 원인 분석 결과:</p>
                    <p className="text-neutral-700">
                      이번 달 에너지 비용 증가의 주요 원인은 다음과 같습니다:
                    </p>
                  </div>
                  <ol className="list-decimal list-inside text-neutral-700 space-y-2 ml-2">
                    <li>HD현대중공업 생산량 12.4% 증가 → 에너지 사용량 45,678 TOE 증가</li>
                    <li>도시가스 단가 8.5% 상승 → 비용 8.7억원 증가</li>
                    <li>크레인 가동 시간 234시간 증가 → 피크전력 18% 상승</li>
                  </ol>
                  <div className="pt-3 border-t border-neutral-200">
                    <p className="font-semibold mb-2 text-neutral-900 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-emerald-600" />
                      예상 절감 방안:
                    </p>
                    <ul className="space-y-2 text-neutral-700 ml-2">
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-500 mt-0.5">✓</span>
                        <span>크레인 가동 시간 분산: <strong className="text-emerald-600">월 2.3억원 절감 가능</strong></span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-500 mt-0.5">✓</span>
                        <span>OT 작업 시간 최적화: <strong className="text-emerald-600">월 1.2억원 절감 가능</strong></span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-500 mt-0.5">✓</span>
                        <span>도장부스 효율 개선: <strong className="text-emerald-600">월 0.8억원 절감 가능</strong></span>
                      </li>
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-neutral-200">
                    <button className="text-sm text-neutral-700 hover:text-emerald-600 flex items-center gap-2 font-medium transition-colors">
                      <FileText className="w-4 h-4" />
                      상세 리포트 생성
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-neutral-200/50 p-5 bg-gradient-to-r from-neutral-50/50 to-white/50 backdrop-blur-sm">
            <div className="mb-4">
              <div className="text-xs font-medium text-neutral-600 mb-2">추천 질문:</div>
              <div className="flex flex-wrap gap-2">
                {suggestedPrompts.slice(0, 3).map((prompt, idx) => (
                  <button
                    key={idx}
                    className="px-3 py-2 bg-white text-neutral-700 text-xs rounded-lg hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300 border border-neutral-200 shadow-sm hover:shadow-md transition-all"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="에너지 분석에 대해 질문하세요..."
                className="flex-1 px-4 py-3 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all shadow-sm"
              />
              <button className="px-5 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-xl shadow-lg hover:shadow-xl hover:from-emerald-600 hover:to-green-700 transition-all">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-4">
          {/* RAG Sources */}
          <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <h3 className="font-semibold text-neutral-900">근거 보기 (RAG Sources)</h3>
            </div>
            <div className="space-y-2 text-sm max-h-64 overflow-y-auto">
              {[
                { title: '운영 매뉴얼', desc: '크레인 최적 가동 가이드라인', relevance: 95 },
                { title: '과거 사례', desc: '2025년 8월 피크전력 관리 사례', relevance: 88 },
                { title: '정책 문서', desc: '에너지 절감 추진 지침 (2026)', relevance: 82 },
                { title: '분석 보고서', desc: '도시가스 단가 트렌드 분석', relevance: 78 },
                { title: '설비 매뉴얼', desc: '고효율 설비 운영 가이드', relevance: 72 },
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-gradient-to-br from-neutral-50 to-white border border-neutral-200 rounded-xl hover:shadow-md hover:border-blue-300 cursor-pointer transition-all group">
                  <div className="font-semibold text-neutral-900 mb-1 text-xs group-hover:text-blue-600 transition-colors">{item.title}</div>
                  <div className="text-xs text-neutral-600 mb-2">{item.desc}</div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full" style={{ width: `${item.relevance}%` }}></div>
                    </div>
                    <span className="text-xs font-semibold text-blue-600">{item.relevance}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <h3 className="font-semibold text-neutral-900">빠른 작업</h3>
            </div>
            <div className="space-y-2">
              {[
                '월간 에너지 리포트 생성',
                '비용 절감 기회 분석',
                '피크전력 예측 및 대응',
                '이상 패턴 탐지',
              ].map((action, idx) => (
                <button key={idx} className="w-full px-4 py-2.5 bg-gradient-to-r from-neutral-50 to-white text-neutral-800 text-sm hover:from-emerald-50 hover:to-green-50 hover:text-emerald-700 border border-neutral-200 hover:border-emerald-300 rounded-xl text-left transition-all shadow-sm hover:shadow-md">
                  {action}
                </button>
              ))}
            </div>
          </div>

          {/* AI Settings */}
          <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg">
                <Settings className="w-4 h-4 text-white" />
              </div>
              <h3 className="font-semibold text-neutral-900">AI 설정</h3>
            </div>
            <div className="space-y-4 text-sm">
              <div>
                <label className="text-neutral-700 mb-2 block font-medium">분석 깊이</label>
                <select className="w-full border border-neutral-200 px-3 py-2 text-sm bg-white rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all">
                  <option>상세 분석</option>
                  <option>기본 분석</option>
                  <option>빠른 분석</option>
                </select>
              </div>
              <div>
                <label className="text-neutral-700 mb-2 block font-medium">RAG 소스</label>
                <div className="space-y-2">
                  {['운영 매뉴얼', '과거 분석', '정책 문서'].map((source, idx) => (
                    <label key={idx} className="flex items-center gap-2 cursor-pointer hover:text-emerald-600 transition-colors">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500" />
                      <span className="text-xs">{source}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
