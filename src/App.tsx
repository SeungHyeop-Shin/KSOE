import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { ThreeCompanyEnergyScreen } from './components/screens/ThreeCompanyEnergyScreen';
import { ProcessEnergyScreen } from './components/screens/ProcessEnergyScreen';
import { ProductionScheduleScreen } from './components/screens/ProductionScheduleScreen';
import { RawMaterialScreen } from './components/screens/RawMaterialScreen';
import { DetailedAnalysisScreen } from './components/screens/DetailedAnalysisScreen';
import { AIAgentScreen } from './components/screens/AIAgentScreen';
import { ReportScreen } from './components/screens/ReportScreen';
import { ArchitectureDiagram } from './components/screens/ArchitectureDiagram';
import { AdminScreen } from './components/screens/AdminScreen';
import { LandingScreen } from './components/screens/LandingScreen';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('landing');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <DashboardScreen />;
      case 'three-company':
        return <ThreeCompanyEnergyScreen />;
      case 'process':
        return <ProcessEnergyScreen />;
      case 'schedule':
        return <ProductionScheduleScreen />;
      case 'raw-material':
        return <RawMaterialScreen />;
      case 'detailed-analysis':
        return <DetailedAnalysisScreen />;
      case 'ai-agent':
        return <AIAgentScreen />;
      case 'report':
        return <ReportScreen />;
      case 'architecture':
        return <ArchitectureDiagram />;
      case 'admin':
        return <AdminScreen />;
      default:
        return <DashboardScreen />;
    }
  };

  if (activeScreen === 'landing') {
    return <LandingScreen onEnter={() => setActiveScreen('dashboard')} />;
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-neutral-50 via-neutral-100/50 to-neutral-50">
      <Header onNavigate={setActiveScreen} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeScreen={activeScreen} onNavigate={setActiveScreen} />
        <main className="flex-1 overflow-y-auto relative">
          {renderScreen()}
        </main>
      </div>
    </div>
  );
}