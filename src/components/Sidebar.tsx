import React, { useState } from 'react';
import { LayoutDashboard, BarChart3, Factory, Calendar, TrendingUp, AlertCircle, Bot, FileText, Network, Building2, Zap, ChevronLeft, ChevronRight } from 'lucide-react';

interface SidebarProps {
  activeScreen: string;
  onNavigate: (screen: string) => void;
}

export function Sidebar({ activeScreen, onNavigate }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: '통합 대시보드', subtitle: 'Dashboard', icon: LayoutDashboard },
    { id: 'three-company', label: '조선 3사 비교', subtitle: 'Company Comparison', icon: Building2 },
    { id: 'process', label: '공정별 분석', subtitle: 'Process Analytics', icon: Factory },
    { id: 'schedule', label: '생산 스케줄', subtitle: 'Production Schedule', icon: Calendar },
    { id: 'raw-material', label: '원자재 시세 및 지표', subtitle: 'External Factors', icon: TrendingUp },
    { id: 'detailed-analysis', label: '에너지 증감 분석', subtitle: 'Energy Analytics', icon: Zap },
    { id: 'ai-agent', label: 'AI 분석', subtitle: 'AI Analytics', icon: Bot },
  ];

  return (
    <aside className={`relative bg-neutral-50 border-r border-neutral-200 overflow-y-auto transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`}>
      {/* Menu Items */}
      <nav className="p-3">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                    isActive
                      ? 'bg-[#E8F5EA] text-[#2D8B3E]'
                      : 'text-neutral-700 hover:bg-neutral-100'
                  }`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-[#2D8B3E]' : 'text-neutral-600'}`} />
                  {!isCollapsed && (
                    <div className="flex-1 text-left">
                      <div className={`text-sm ${isActive ? 'font-medium text-[#2D8B3E]' : 'text-neutral-900'}`}>
                        {item.label}
                      </div>
                      <div className="text-xs text-neutral-500">{item.subtitle}</div>
                    </div>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Collapse Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-1/2 -translate-y-1/2 right-2 flex items-center justify-center hover:opacity-70 transition-all z-10"
      >
        {isCollapsed ? (
          <ChevronRight className="w-5 h-5 text-[#4A9B6E]" />
        ) : (
          <ChevronLeft className="w-5 h-5 text-[#4A9B6E]" />
        )}
      </button>
    </aside>
  );
}