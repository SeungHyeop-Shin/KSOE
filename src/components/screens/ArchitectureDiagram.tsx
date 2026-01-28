import React from 'react';
import { Database, Cloud, ArrowRight, Shield, FileSearch, Bell, Network, Lock, Server, Cpu, Layers, ArrowLeftRight, CheckCircle2, Bot } from 'lucide-react';

export function ArchitectureDiagram() {
  return (
    <div className="p-8 bg-gradient-to-br from-neutral-50 via-white to-neutral-50 relative min-h-full">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-xl shadow-lg">
            <Network className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">데이터 및 권한 (시스템 아키텍처)</h2>
            <p className="text-sm text-neutral-600 mt-0.5">On-premise Hi에너지와 Cloud CEMS 간의 보안 데이터 연동 구조</p>
          </div>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-8 shadow-xl relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 via-blue-500 to-indigo-500"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch relative z-10">
          
          {/* On-Premise Section (Left) */}
          <div className="flex flex-col h-full">
            <div className="mb-4 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full mb-3">
                <Server className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">On-Premise Zone</span>
              </div>
              <h3 className="text-xl font-bold text-neutral-900">Hi에너지 플랫폼</h3>
              <p className="text-xs text-neutral-500 mt-1">민감 데이터 보관 및 사용자 접점</p>
            </div>

            <div className="flex-1 bg-gradient-to-b from-emerald-50/50 to-white border-2 border-emerald-100 rounded-2xl p-6 shadow-sm flex flex-col gap-4 relative group hover:border-emerald-300 transition-all duration-300">
              {/* Data Lake */}
              <div className="bg-white border border-emerald-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-3 mb-3 border-b border-emerald-100 pb-3">
                  <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
                    <Database className="w-5 h-5" />
                  </div>
                  <div className="font-bold text-neutral-900">데이터 레이크</div>
                </div>
                <ul className="space-y-2">
                  {['현대중공업 에너지 데이터', '현대미포조선 에너지 데이터', '현대삼호중공업 에너지 데이터', '실시간 설비/센서 로그'].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-neutral-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Security Layer */}
              <div className="bg-neutral-800 text-white rounded-xl p-5 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 opacity-10">
                  <Shield className="w-24 h-24" />
                </div>
                <div className="flex items-center gap-3 mb-3 border-b border-neutral-600 pb-3">
                  <Lock className="w-5 h-5 text-emerald-400" />
                  <div className="font-bold">보안 영역 (Secure Zone)</div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-neutral-300">
                  <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> 개인정보 암호화</div>
                  <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> 접근 제어 (IAM)</div>
                  <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> 데이터 마스킹</div>
                  <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> 감사 로그</div>
                </div>
              </div>

              {/* Portal UI */}
              <div className="bg-white border border-neutral-200 rounded-xl p-5 shadow-sm mt-auto">
                <div className="font-bold text-neutral-900 mb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-neutral-500" />
                  통합 포털 UI
                </div>
                <div className="text-xs text-neutral-500 leading-relaxed">
                  Single Sign-On (SSO) 기반 대시보드 및 리포트 제공. 사용자는 Hi에너지만 접속.
                </div>
              </div>
            </div>
          </div>

          {/* Interface Section (Center) */}
          <div className="flex flex-col items-center justify-center py-8 relative">
            <div className="absolute inset-0 flex items-center justify-center -z-10">
              <div className="w-full h-1 bg-gradient-to-r from-emerald-200 via-neutral-200 to-blue-200 border-t border-b border-dashed border-neutral-300"></div>
            </div>
            
            <div className="bg-white border-2 border-neutral-200 rounded-2xl p-6 shadow-xl w-full max-w-sm z-10 flex flex-col items-center gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white shadow-lg mx-auto mb-3">
                  <ArrowLeftRight className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-neutral-900">데이터 인터페이스</h4>
                <p className="text-xs text-neutral-500 mt-1">Secure Gateway</p>
              </div>

              <div className="w-full space-y-4">
                {/* Outbound */}
                <div className="group relative bg-gradient-to-r from-emerald-50 to-neutral-50 border border-emerald-100 rounded-lg p-3 hover:shadow-md transition-all">
                  <div className="absolute -right-3 top-1/2 -translate-y-1/2 text-emerald-400">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                  <div className="text-[10px] font-bold text-emerald-600 uppercase mb-1">Outbound (To Cloud)</div>
                  <div className="text-xs font-medium text-neutral-700">
                    비식별화 데이터, 집계 지표, 익명화 이벤트
                  </div>
                </div>

                {/* Inbound */}
                <div className="group relative bg-gradient-to-r from-neutral-50 to-blue-50 border border-blue-100 rounded-lg p-3 hover:shadow-md transition-all">
                  <div className="absolute -left-3 top-1/2 -translate-y-1/2 text-blue-400 rotate-180">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                  <div className="text-[10px] font-bold text-blue-600 uppercase mb-1 text-right">Inbound (From Cloud)</div>
                  <div className="text-xs font-medium text-neutral-700 text-right">
                    AI 분석 결과, 인사이트, 예측 모델, 알람
                  </div>
                </div>
              </div>

              <div className="w-full pt-4 border-t border-neutral-100">
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <div className="flex items-center gap-1">
                    <Lock className="w-3 h-3" /> TLS 1.3 암호화
                  </div>
                  <div className="flex items-center gap-1">
                    <Shield className="w-3 h-3" /> API 인증
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cloud Section (Right) */}
          <div className="flex flex-col h-full">
            <div className="mb-4 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-full mb-3">
                <Cloud className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">Cloud Zone</span>
              </div>
              <h3 className="text-xl font-bold text-neutral-900">CEMS 분석 플랫폼</h3>
              <p className="text-xs text-neutral-500 mt-1">고성능 AI 분석 및 추론 엔진</p>
            </div>

            <div className="flex-1 bg-gradient-to-b from-blue-50/50 to-white border-2 border-blue-100 rounded-2xl p-6 shadow-sm flex flex-col gap-4 relative group hover:border-blue-300 transition-all duration-300">
              
              {/* AI Engine */}
              <div className="bg-gradient-to-br from-indigo-900 to-blue-900 text-white rounded-xl p-5 shadow-lg relative overflow-hidden">
                <div className="absolute -bottom-4 -right-4 p-3 opacity-20">
                  <Cpu className="w-32 h-32" />
                </div>
                <div className="flex items-center gap-3 mb-4 border-b border-white/20 pb-3">
                  <div className="p-1.5 bg-white/20 rounded backdrop-blur-sm">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="font-bold">AI Core Engine</div>
                </div>
                <ul className="space-y-2 text-sm text-blue-100 relative z-10">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div> 예측 분석 (Forecasting)</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div> 이상 탐지 (Anomaly)</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div> 최적화 시뮬레이션</li>
                </ul>
              </div>

              {/* RAG Agent */}
              <div className="bg-white border border-purple-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-2 mb-2 font-bold text-purple-900">
                  <FileSearch className="w-4 h-4 text-purple-600" />
                  AI Agent (RAG)
                </div>
                <p className="text-xs text-neutral-600 mb-3">
                  운영 매뉴얼 및 과거 사례 기반 실시간 답변 생성
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-purple-50 text-purple-700 text-[10px] rounded border border-purple-100">벡터 DB</span>
                  <span className="px-2 py-1 bg-purple-50 text-purple-700 text-[10px] rounded border border-purple-100">LLM 추론</span>
                </div>
              </div>

              {/* Output */}
              <div className="bg-white border border-blue-200 rounded-xl p-5 shadow-sm mt-auto">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-bold text-neutral-900 flex items-center gap-2">
                    <Bell className="w-4 h-4 text-neutral-500" />
                    분석 결과
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-neutral-600">
                  <div className="p-2 bg-neutral-50 rounded">인사이트 도출</div>
                  <div className="p-2 bg-neutral-50 rounded">자동 리포팅</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-4 gap-6 mt-8">
        {[
          { title: '데이터 분리 (Data Separation)', desc: '민감 정보는 On-premise에 남기고, 분석에 필요한 최소 데이터만 클라우드로 전송하여 보안성 확보', icon: Shield, color: 'emerald' },
          { title: '단일 접점 (Single Interface)', desc: '사용자는 별도의 CEMS 접속 없이 기존 Hi에너지 포털에서 모든 분석 결과를 통합 조회', icon: Layers, color: 'blue' },
          { title: '비용 효율성 (Cost Effective)', desc: '기존 시스템 UI를 최대한 활용하고, 클라우드는 고성능 연산 자원만 사용하여 도입 비용 절감', icon: Database, color: 'indigo' },
          { title: '유연한 확장성 (Scalability)', desc: '분석 수요 증가 시 클라우드 리소스를 즉시 확장하여 대규모 시뮬레이션 대응 가능', icon: Cloud, color: 'purple' },
        ].map((feature, idx) => (
          <div key={idx} className={`bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-l-4 border-l-${feature.color}-500`}>
            <div className={`w-10 h-10 rounded-xl bg-${feature.color}-50 flex items-center justify-center mb-4`}>
              <feature.icon className={`w-5 h-5 text-${feature.color}-600`} />
            </div>
            <h4 className="font-bold text-neutral-900 mb-2 text-sm">{feature.title}</h4>
            <p className="text-xs text-neutral-600 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>
      
      {/* Data Flow Legend */}
      <div className="mt-8 bg-neutral-50 border border-neutral-200 rounded-2xl p-6">
        <h4 className="text-sm font-bold text-neutral-900 mb-4 flex items-center gap-2">
          <div className="w-1.5 h-4 bg-neutral-800 rounded-full"></div>
          데이터 처리 흐름 (Data Flow Workflow)
        </h4>
        <div className="flex items-center justify-between gap-4 text-xs">
          {[
            { step: 1, text: '3사 조선소 에너지 데이터 수집 (Data Lake)' },
            { step: 2, text: '비식별화 및 집계 (Secure Gateway)' },
            { step: 3, text: '클라우드 전송 및 AI 분석 (CEMS)' },
            { step: 4, text: '인사이트 및 권고안 생성 (AI/RAG)' },
            { step: 5, text: 'Hi에너지 포털로 결과 반환 및 시각화' }
          ].map((item, i) => (
            <div key={i} className="flex-1 flex flex-col items-center text-center group">
              <div className="w-8 h-8 rounded-full bg-white border-2 border-neutral-300 text-neutral-500 font-bold flex items-center justify-center mb-3 group-hover:border-emerald-500 group-hover:text-emerald-600 group-hover:scale-110 transition-all shadow-sm">
                {item.step}
              </div>
              <p className="text-neutral-600 group-hover:text-neutral-900 font-medium transition-colors px-2 leading-snug">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
