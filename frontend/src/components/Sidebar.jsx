import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Compass, 
  Ship, 
  Cpu, 
  Leaf, 
  Sparkles,
  BarChart3,
  Presentation,
  Download,
  FileSpreadsheet,
  CheckCircle2
} from 'lucide-react';

export const Sidebar = ({ activeTab, onSelectTab }) => {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard, badge: 'KPIs' },
    { id: 'voyage', label: 'Voyage Planning & QPSO', icon: Compass, badge: 'Optimizer' },
    { id: 'fleet', label: 'Fleet Management', icon: Ship, badge: '105 Ships' },
    { id: 'fuel-prediction', label: 'Fuel ML Simulator', icon: Cpu, badge: 'XGBoost' },
    { id: 'emissions', label: 'Emission & Carbon Tax', icon: Leaf, badge: 'EU ETS' },
    { id: 'ai-insights', label: 'AI Insights & Benchmarks', icon: Sparkles, badge: 'Advisory' },
  ];

  const handleDownloadPPT = async () => {
    setDownloading(true);
    setDownloaded(false);
    try {
      const response = await fetch('/api/download-ppt');
      if (!response.ok) throw new Error('Failed to generate presentation');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'QuantumFleet_SIH26138_Executive_PitchDeck.pptx';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 4000);
    } catch (err) {
      console.error('Download error:', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 p-4 lg:min-h-[calc(100vh-4rem)] flex-shrink-0 flex flex-col justify-between">
      <div>
        <div className="mb-3 px-3 hidden lg:block">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Navigation Modules</span>
        </div>

        <nav className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1 pb-2 lg:pb-0 scrollbar-none">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap lg:whitespace-normal cursor-pointer ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-200'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-emerald-600'}`} />
                  <span>{item.label}</span>
                </div>
                
                {item.badge && (
                  <span className={`hidden sm:inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Dedicated Download Presentation (PPT) Box */}
      <div className="mt-6 pt-4 border-t border-slate-100 hidden lg:block">
        <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-950 text-white p-4 rounded-2xl shadow-sm border border-emerald-700/50">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/30 flex items-center justify-center text-emerald-300">
              <Presentation className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold tracking-tight text-emerald-100">SIH Pitch Deck</span>
          </div>

          <p className="text-[11px] text-emerald-200/80 leading-relaxed mb-3">
            Download the complete 15-slide executive presentation (.PPTX) with ML metrics, cost ranges, and QPSO benchmark tables.
          </p>

          <button
            onClick={handleDownloadPPT}
            disabled={downloading}
            className="w-full py-2 px-3 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-emerald-950 font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center space-x-1.5 disabled:opacity-75 cursor-pointer"
          >
            {downloading ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-emerald-950 border-t-transparent rounded-full animate-spin" />
                <span>Generating PPT...</span>
              </>
            ) : downloaded ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-950" />
                <span>Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5 text-emerald-950" />
                <span>Download PPT</span>
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
