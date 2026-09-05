import React, { useState } from 'react';
import { ResultCard } from './ResultCard';
import { ArrowRight, Trophy, Download, Presentation, CheckCircle2 } from 'lucide-react';

export const ResultsList = ({ data, loading }) => {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadVoyagePPT = async () => {
    if (!data) return;
    setDownloading(true);
    setDownloaded(false);
    try {
      const response = await fetch('/api/download-voyage-ppt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Failed to generate voyage presentation');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `QuantumFleet_Voyage_${data.origin_port.split(' ')[0]}_to_${data.destination_port.split(' ')[0]}.pptx`;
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

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-800">Optimizing Fleet & Fuel Options</h3>
        <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
          Evaluating vessel capacities, maritime sea routes, fuel price variations, late fees, and emissions to determine the top 10 options...
        </p>
      </div>
    );
  }

  if (!data || !data.results || data.results.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Banner Header with 1-click Download PPT Button */}
      <div className="bg-emerald-900 text-white rounded-2xl p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-300 uppercase tracking-wider mb-1">
              <Trophy className="w-4 h-4 text-emerald-300" />
              <span>Top 10 Ranked Fleet Configurations</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-lg sm:text-xl font-bold tracking-tight">
              <span>{data.origin_port}</span>
              <ArrowRight className="w-4 h-4 text-emerald-400" />
              <span>{data.destination_port}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-3 py-1.5 rounded-lg bg-emerald-800/80 border border-emerald-700 text-emerald-100 font-medium">
                Cargo: <strong>{data.cargo_weight}</strong> ({data.cargo_type})
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-800/80 border border-emerald-700 text-emerald-100 font-medium">
                Priority: <strong>{data.priority}</strong>
              </span>
            </div>

            {/* Direct Export Voyage PPT Button */}
            <button
              onClick={handleDownloadVoyagePPT}
              disabled={downloading}
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-emerald-950 font-bold text-xs shadow-sm transition-all cursor-pointer disabled:opacity-75"
            >
              {downloading ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-emerald-950 border-t-transparent rounded-full animate-spin" />
                  <span>Generating...</span>
                </>
              ) : downloaded ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Report Exported!</span>
                </>
              ) : (
                <>
                  <Presentation className="w-3.5 h-3.5" />
                  <span>Export PPT Report</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {data.results.map((item) => (
          <ResultCard key={`${item.rank}-${item.ship_type}-${item.fuel_type}`} item={item} />
        ))}
      </div>
    </div>
  );
};
