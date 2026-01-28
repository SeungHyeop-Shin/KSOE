import React from 'react';
import { User, Bell, Settings, MapPin, CloudSun, Droplets } from 'lucide-react';
import ciLogo from 'figma:asset/f39bad18a38b2a1068c3973f5fa9108587e70753.png';

interface HeaderProps {
  onNavigate?: (screen: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-neutral-300 flex items-center justify-between px-6 z-50 relative">
      <div className="flex items-center gap-4">
        <img src={ciLogo} alt="HD한국조선해양 CI" className="h-6 w-auto object-contain" />
        <div>
          <h1 className="font-bold text-neutral-900">조선부문 통합에너지관리플랫폼</h1>
          <p className="text-xs text-neutral-600">ESG기획부</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {/* Weather Widget */}
        <div className="hidden lg:flex items-center gap-4 px-4 py-1.5 bg-neutral-50/80 backdrop-blur-sm border border-neutral-200 rounded-full shadow-sm mr-2 hover:bg-white transition-colors">
          <div className="flex items-center gap-1.5 border-r border-neutral-200 pr-4">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-xs font-medium text-neutral-600">울산광역시</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <CloudSun className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-medium text-neutral-700">구름많음</span>
            </div>
            <div className="text-sm font-bold text-neutral-900">21°C</div>
            <div className="flex items-center gap-1 text-xs text-neutral-500">
              <Droplets className="w-3 h-3 text-sky-500" />
              <span>62%</span>
            </div>
          </div>
        </div>

        <button className="p-2 hover:bg-[#00E600]/10 rounded transition-colors relative">
          <Bell className="w-5 h-5 text-neutral-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
        <button 
          className="p-2 hover:bg-[#00E600]/10 rounded transition-colors"
          title="설정"
        >
          <Settings className="w-5 h-5 text-neutral-600" />
        </button>
        <button 
          onClick={() => onNavigate?.('admin')}
          className="flex items-center gap-2 p-2 hover:bg-[#00E600]/10 rounded transition-colors"
        >
          <User className="w-5 h-5 text-neutral-600" />
          <span className="text-sm text-neutral-700">관리자</span>
        </button>
      </div>
    </header>
  );
}