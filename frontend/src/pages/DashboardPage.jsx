import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { DashboardView } from '../components/DashboardView';
import { VoyagePlanningView } from '../components/VoyagePlanningView';
import { FleetManagementView } from '../components/FleetManagementView';
import { FuelPredictionView } from '../components/FuelPredictionView';
import { EmissionAnalyticsView } from '../components/EmissionAnalyticsView';
import { AIInsightsView } from '../components/AIInsightsView';

export const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'voyage':
        return <VoyagePlanningView />;
      case 'fleet':
        return <FleetManagementView />;
      case 'fuel-prediction':
        return <FuelPredictionView />;
      case 'emissions':
        return <EmissionAnalyticsView />;
      case 'ai-insights':
        return <AIInsightsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col">
      <Navbar />

      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto">
        <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {renderActiveView()}
        </main>
      </div>

      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4">
          QuantumFleet • SIH26138 Green Fleet & Voyage Optimization • Team Vanakkam
        </div>
      </footer>
    </div>
  );
};
