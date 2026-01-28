import React, { useState, useEffect } from 'react';
import {
  Settings,
  Layout,
  Image as ImageIcon,
  Type,
  Save,
  Plus,
  Trash2,
  Search,
  MoreVertical,
  CheckCircle2,
  AlertCircle,
  Lock,
  ArrowRight,
  LogOut
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useAuth } from '../../contexts/AuthContext';
import {
  getCMSContentBySection,
  updateCMSContent,
  createCMSContent,
  deleteCMSContent,
  CMSContent,
  CMSSection
} from '../../services/cmsService';

// Types for our mock data
interface ContentItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  imageUrl?: string;
  lastUpdated: string;
  status: 'active' | 'draft';
}

interface Section {
  id: string;
  name: string;
  description: string;
  items: ContentItem[];
}

// Mock Data (Firebase 연동 전 폴백용)
const INITIAL_DATA: Record<string, Section[]> = {
  services: [
    {
      id: 'core-services',
      name: '핵심 서비스 (Core Services)',
      description: '메인 대시보드 및 분석 기능 관련 콘텐츠',
      items: [
        {
          id: 'svc-1',
          title: '에너지 모니터링',
          subtitle: 'Energy Monitoring',
          description: '실시간 전력, 가스, 유류 소비량 모니터링 및 트렌드 분석을 제공합니다.',
          imageUrl: 'https://images.unsplash.com/photo-1761141535933-7f8e9f468865?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZGFzaGJvYXJkJTIwaW50ZXJmYWNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3Njk2MTEyMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          lastUpdated: '2024-03-10',
          status: 'active'
        },
        {
          id: 'svc-2',
          title: 'CEMS 통합 분석',
          subtitle: 'Integration Analytics',
          description: '클라우드 기반의 탄소 배출량 관리 및 AI 최적화 제안 시스템입니다.',
          imageUrl: '',
          lastUpdated: '2024-03-08',
          status: 'active'
        }
      ]
    }
  ],
  pages: [
    {
      id: 'landing',
      name: '랜딩/로그인 페이지',
      description: '서비스 진입점 및 소개 관련 콘텐츠',
      items: [
        {
          id: 'pg-1',
          title: 'HD현대 조선부문 에너지 통합 플랫폼',
          subtitle: 'Main Banner',
          description: '스마트 조선소를 위한 차세대 에너지 관리 솔루션에 오신 것을 환영합니다.',
          imageUrl: 'https://images.unsplash.com/photo-1606836277487-3fc59b51683d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlweWFyZCUyMGluZHVzdHJ5JTIwY3JhbmV8ZW58MXx8fHwxNzY5NjExMjE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          lastUpdated: '2024-02-15',
          status: 'active'
        }
      ]
    },
    {
      id: 'dashboard-widgets',
      name: '대시보드 위젯 설정',
      description: '사용자 대시보드 기본 노출 위젯 관리',
      items: []
    }
  ]
};

export function AdminScreen() {
  // Firebase Auth
  const { user, isAdmin, isLoading: authLoading, logout } = useAuth();

  // CMS State
  const [activeTab, setActiveTab] = useState<'services' | 'pages'>('services');
  const [sections, setSections] = useState<Record<string, Section[]>>(INITIAL_DATA);
  const [selectedSectionId, setSelectedSectionId] = useState<string>(
    INITIAL_DATA['services'][0].id
  );
  const [selectedItemId, setSelectedItemId] = useState<string | null>(
    INITIAL_DATA['services'][0].items[0].id
  );
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<ContentItem>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Firebase에서 CMS 데이터 로드
  useEffect(() => {
    async function loadCMSData() {
      try {
        // Firebase 연동 시 주석 해제
        // const servicesData = await getCMSContentBySection('services');
        // const pagesData = await getCMSContentBySection('pages');
        // setSections({
        //   services: servicesData,
        //   pages: pagesData
        // });
      } catch (error) {
        console.error('CMS 데이터 로드 실패:', error);
        // 폴백: Mock 데이터 사용
      }
    }

    if (user && isAdmin) {
      loadCMSData();
    }
  }, [user, isAdmin]);

  const handleItemClick = (item: ContentItem) => {
    setSelectedItemId(item.id);
    setEditForm(item);
    setIsEditing(false);
    setSaveMessage(null);
  };

  const handleSave = async () => {
    if (!editForm.id) return;

    setIsSaving(true);
    setSaveMessage(null);

    try {
      // Firebase 연동 시 주석 해제
      // await updateCMSContent(editForm.id, editForm as CMSContent);

      // 로컬 상태 업데이트 (데모용)
      setSections(prev => {
        const newSections = { ...prev };
        Object.keys(newSections).forEach(tab => {
          newSections[tab] = newSections[tab].map(section => ({
            ...section,
            items: section.items.map(item =>
              item.id === editForm.id
                ? { ...item, ...editForm, lastUpdated: new Date().toISOString().split('T')[0] }
                : item
            )
          }));
        });
        return newSections;
      });

      setSaveMessage('변경사항이 저장되었습니다.');
      setIsEditing(false);
    } catch (error) {
      console.error('저장 실패:', error);
      setSaveMessage('저장에 실패했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('로그아웃 실패:', error);
    }
  };

  // 로딩 중
  if (authLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-neutral-100">
        <div className="w-8 h-8 border-4 border-neutral-200 border-t-[#008233] rounded-full animate-spin" />
        <p className="mt-4 text-sm text-neutral-600">로딩 중...</p>
      </div>
    );
  }

  // 로그인되지 않은 경우
  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-neutral-100">
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-neutral-200 w-full max-w-md">
          <div className="flex flex-col items-center mb-6">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <Lock className="w-6 h-6 text-red-600" />
            </div>
            <h2 className="text-xl font-bold text-neutral-900">로그인 필요</h2>
            <p className="text-sm text-neutral-500 mt-1 text-center">
              관리자 페이지에 접근하려면 먼저 로그인해주세요.
            </p>
          </div>
          <p className="text-xs text-neutral-400 text-center">
            랜딩 페이지에서 로그인 후 다시 시도해주세요.
          </p>
        </div>
      </div>
    );
  }

  // 관리자가 아닌 경우
  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-neutral-100">
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-neutral-200 w-full max-w-md">
          <div className="flex flex-col items-center mb-6">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="w-6 h-6 text-amber-600" />
            </div>
            <h2 className="text-xl font-bold text-neutral-900">접근 권한 없음</h2>
            <p className="text-sm text-neutral-500 mt-1 text-center">
              관리자 권한이 필요합니다.<br />
              계정: {user.email}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            로그아웃
          </button>
        </div>
      </div>
    );
  }

  const currentSections = sections[activeTab];
  const selectedSection = currentSections.find(s => s.id === selectedSectionId);
  const selectedItem = selectedSection?.items.find(i => i.id === selectedItemId);

  return (
    <div className="flex h-full bg-neutral-100 font-sans">
      {/* 1. Admin Sidebar (Left Panel) */}
      <div className="w-64 bg-white border-r border-neutral-200 flex flex-col">
        <div className="p-5 border-b border-neutral-100">
          <div className="flex items-center gap-2 text-[#008233] mb-1">
            <Settings className="w-5 h-5" />
            <h2 className="font-bold text-lg">Admin Console</h2>
          </div>
          <p className="text-xs text-neutral-500">콘텐츠 관리 시스템 (CMS)</p>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          <button
            onClick={() => { setActiveTab('services'); setSelectedSectionId(INITIAL_DATA.services[0].id); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'services'
              ? 'bg-green-50 text-[#008233]'
              : 'text-neutral-600 hover:bg-neutral-50'
              }`}
          >
            <Layout className="w-4 h-4" />
            서비스 섹션 관리
          </button>
          <button
            onClick={() => { setActiveTab('pages'); setSelectedSectionId(INITIAL_DATA.pages[0].id); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'pages'
              ? 'bg-green-50 text-[#008233]'
              : 'text-neutral-600 hover:bg-neutral-50'
              }`}
          >
            <Type className="w-4 h-4" />
            페이지 섹션 관리
          </button>
        </nav>

        <div className="p-4 bg-neutral-50 m-3 rounded-lg border border-neutral-100">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5" />
            <div className="text-xs text-neutral-600">
              <span className="font-semibold block mb-1">관리자 모드</span>
              현재 관리자 권한으로 접속 중입니다. 변경 사항은 즉시 반영됩니다.
            </div>
          </div>
        </div>
      </div>

      {/* 2. Content List (Middle Panel) */}
      <div className="w-80 bg-white border-r border-neutral-200 flex flex-col">
        <div className="p-4 border-b border-neutral-100 flex justify-between items-center">
          <h3 className="font-semibold text-neutral-800">
            {activeTab === 'services' ? '서비스 목록' : '페이지 목록'}
          </h3>
          <button className="p-1.5 hover:bg-neutral-100 rounded-md text-neutral-500">
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 border-b border-neutral-100">
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="검색..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:border-[#008233]"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {currentSections.map(section => (
            <div key={section.id} className="mb-4">
              <div className="px-4 py-2 bg-neutral-50 text-xs font-bold text-neutral-500 uppercase tracking-wider">
                {section.name}
              </div>
              <div>
                {section.items.length === 0 ? (
                  <div className="px-4 py-8 text-center text-xs text-neutral-400">
                    등록된 콘텐츠가 없습니다.
                  </div>
                ) : (
                  section.items.map(item => (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item)}
                      className={`w-full text-left px-4 py-3 border-b border-neutral-100 hover:bg-neutral-50 transition-colors flex gap-3 ${selectedItemId === item.id ? 'bg-green-50/50 border-l-4 border-l-[#008233]' : 'border-l-4 border-l-transparent'
                        }`}
                    >
                      <div className="w-12 h-12 rounded-lg bg-neutral-200 overflow-hidden flex-shrink-0">
                        {item.imageUrl ? (
                          <ImageWithFallback
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-neutral-400">
                            <ImageIcon className="w-5 h-5" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-neutral-900 truncate">{item.title}</div>
                        <div className="text-xs text-neutral-500 truncate">{item.subtitle || '-'}</div>
                        <div className="flex items-center gap-1 mt-1">
                          <span className={`w-1.5 h-1.5 rounded-full ${item.status === 'active' ? 'bg-green-500' : 'bg-neutral-300'}`} />
                          <span className="text-[10px] text-neutral-400">{item.status === 'active' ? '게시중' : '임시저장'}</span>
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Editor (Right Panel) */}
      <div className="flex-1 bg-neutral-50/50 flex flex-col h-full overflow-hidden">
        {selectedItemId && editForm ? (
          <>
            {/* Header */}
            <div className="px-8 py-5 bg-white border-b border-neutral-200 flex justify-between items-center">
              <div>
                <h1 className="text-xl font-bold text-neutral-900">콘텐츠 수정</h1>
                <p className="text-sm text-neutral-500 mt-1">ID: {selectedItemId} • 마지막 수정: {editForm.lastUpdated}</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="px-4 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 rounded-lg transition-colors"
                >
                  취소
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 text-sm font-medium text-white bg-[#008233] hover:bg-[#006e2b] rounded-lg shadow-sm flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  저장하기
                </button>
              </div>
            </div>

            {/* Form */}
            <div className="flex-1 overflow-y-auto p-8">
              <div className="max-w-3xl mx-auto space-y-6">

                {/* Image Section */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200">
                  <h3 className="text-sm font-semibold text-neutral-900 mb-4 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-neutral-500" />
                    대표 이미지
                  </h3>
                  <div className="flex gap-6 items-start">
                    <div className="w-64 h-40 bg-neutral-100 rounded-lg border-2 border-dashed border-neutral-300 flex items-center justify-center overflow-hidden relative group cursor-pointer hover:border-[#008233] transition-colors">
                      {editForm.imageUrl ? (
                        <>
                          <ImageWithFallback src={editForm.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-sm font-medium">
                            이미지 변경
                          </div>
                        </>
                      ) : (
                        <div className="text-center p-4">
                          <ImageIcon className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
                          <span className="text-xs text-neutral-400">이미지를 업로드하거나<br />URL을 입력하세요</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">이미지 URL</label>
                        <input
                          type="text"
                          value={editForm.imageUrl || ''}
                          onChange={(e) => setEditForm({ ...editForm, imageUrl: e.target.value })}
                          className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#008233] font-mono text-neutral-600"
                          placeholder="https://..."
                        />
                      </div>
                      <div className="text-xs text-neutral-500 leading-relaxed">
                        * 권장 사이즈: 1920 x 1080px (16:9 비율)<br />
                        * 지원 형식: JPG, PNG, WEBP<br />
                        * 최대 용량: 5MB
                      </div>
                    </div>
                  </div>
                </div>

                {/* Text Content Section */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200">
                  <h3 className="text-sm font-semibold text-neutral-900 mb-4 flex items-center gap-2">
                    <Type className="w-4 h-4 text-neutral-500" />
                    텍스트 콘텐츠
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">제목 (Title)</label>
                        <input
                          type="text"
                          value={editForm.title || ''}
                          onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                          className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#008233]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 mb-1">부제목 (Subtitle)</label>
                        <input
                          type="text"
                          value={editForm.subtitle || ''}
                          onChange={(e) => setEditForm({ ...editForm, subtitle: e.target.value })}
                          className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#008233]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">설명 (Description)</label>
                      <textarea
                        rows={5}
                        value={editForm.description || ''}
                        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#008233] resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Settings Section */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200">
                  <h3 className="text-sm font-semibold text-neutral-900 mb-4 flex items-center gap-2">
                    <Settings className="w-4 h-4 text-neutral-500" />
                    표시 설정
                  </h3>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        checked={editForm.status === 'active'}
                        onChange={() => setEditForm({ ...editForm, status: 'active' })}
                        className="w-4 h-4 text-[#008233] focus:ring-[#008233]"
                      />
                      <span className="text-sm text-neutral-700">공개 (Active)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        checked={editForm.status === 'draft'}
                        onChange={() => setEditForm({ ...editForm, status: 'draft' })}
                        className="w-4 h-4 text-[#008233] focus:ring-[#008233]"
                      />
                      <span className="text-sm text-neutral-700">비공개 (Draft)</span>
                    </label>
                  </div>
                </div>

              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-neutral-400">
            <Settings className="w-12 h-12 mb-4 opacity-20" />
            <p className="text-sm">왼쪽 목록에서 수정할 항목을 선택해주세요.</p>
          </div>
        )}
      </div>
    </div>
  );
}