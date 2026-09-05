import React, { useState } from 'react';
import { 
  Clock, 
  DollarSign, 
  Leaf, 
  Fuel, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Ship, 
  Navigation,
  Wind,
  ShieldCheck,
  TrendingDown,
  AlertCircle,
  Gauge,
  Layers,
  Banknote,
  PiggyBank,
  CheckCircle2,
  Globe2
} from 'lucide-react';

export const ResultCard = ({ item }) => {
  const [showDetails, setShowDetails] = useState(false);

  const badgeConfig = {
    green: {
      bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      dot: 'bg-emerald-500',
      label: 'Eco-Friendly'
    },
    yellow: {
      bg: 'bg-amber-50 text-amber-700 border-amber-200',
      dot: 'bg-amber-500',
      label: 'Moderate Impact'
    },
    red: {
      bg: 'bg-rose-50 text-rose-700 border-rose-200',
      dot: 'bg-rose-500',
      label: 'Standard Impact'
    }
  };

  const badge = badgeConfig[item.emissions_badge] || badgeConfig.yellow;
  const isRecommended = item.recommended || item.rank === 1;

  return (
    <div 
      className={`bg-white rounded-2xl transition-all duration-200 ${
        isRecommended 
          ? 'border-2 border-emerald-500 ring-2 ring-emerald-500/10 shadow-lg shadow-emerald-500/5 glow-recommended' 
          : 'border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300'
      } overflow-hidden`}
    >
      {isRecommended && (
        <div className="bg-emerald-600 px-4 py-1.5 text-white flex items-center justify-between text-xs font-semibold tracking-wide">
          <div className="flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-200" />
            <span>OPTIMAL RECOMMENDED CHOICE</span>
          </div>
          <span className="bg-white/20 px-2 py-0.5 rounded text-[11px]">Rank #1</span>
        </div>
      )}

      <div className="p-5 sm:p-6">
        {/* Card Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
          <div className="flex items-start sm:items-center space-x-3.5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-base flex-shrink-0 ${
              isRecommended 
                ? 'bg-emerald-100 text-emerald-800' 
                : 'bg-slate-100 text-slate-700'
            }`}>
              #{item.rank}
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <Ship className="w-4 h-4 text-slate-400" />
                <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug">
                  {item.ship_type}
                </h3>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Priority Rank {item.rank} • Optimized Route Fleet</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200">
              <Fuel className="w-3.5 h-3.5 text-emerald-600 mr-1.5" />
              {item.fuel_type}
            </span>
          </div>
        </div>

        {/* 3 Core Metric Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5">
          <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-100">
            <div className="flex items-center text-xs font-medium text-slate-500 mb-1">
              <Clock className="w-3.5 h-3.5 text-slate-400 mr-1.5" />
              Estimated Travel Time
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
              {item.travel_time}
            </div>
          </div>

          <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-100">
            <div className="flex items-center text-xs font-medium text-slate-500 mb-1">
              <DollarSign className="w-3.5 h-3.5 text-emerald-600 mr-1" />
              Total Journey Cost
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-emerald-700 tracking-tight">
              {item.total_cost}
            </div>
          </div>

          <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-100">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center text-xs font-medium text-slate-500">
                <Leaf className="w-3.5 h-3.5 text-emerald-600 mr-1.5" />
                Carbon Emissions
              </div>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${badge.bg}`}>
                <span className={`w-1.5 h-1.5 rounded-full mr-1 ${badge.dot}`} />
                {badge.label}
              </span>
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
              {item.co2_tons}
            </div>
          </div>
        </div>

        {/* Expanded Detailed Breakdown */}
        {item.details && (
          <div>
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setShowDetails(!showDetails)}
                className="inline-flex items-center text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
              >
                <span>{showDetails ? 'Hide comprehensive breakdown' : 'View regional carbon tax, money saved & journey cost'}</span>
                {showDetails ? (
                  <ChevronUp className="w-3.5 h-3.5 ml-1.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 ml-1.5" />
                )}
              </button>
            </div>

            {showDetails && (
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-4 animate-fadeIn">
                
                {/* 1. Regional Carbon Tax & Carbon Money Savings Banner */}
                <div className="bg-gradient-to-r from-emerald-900 to-teal-950 text-white rounded-xl p-4 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-emerald-800/80">
                    <div className="flex items-center space-x-2">
                      <Globe2 className="w-4 h-4 text-emerald-300" />
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                        Real-Time Regional Carbon Tax & Decarbonization ROI
                      </span>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-400 text-emerald-950">
                      <PiggyBank className="w-3.5 h-3.5 mr-1" />
                      {item.details.carbon_tax_saved || 'Carbon Tax Saved'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-xs">
                    <div>
                      <span className="text-emerald-300/80">Regional Regime:</span>
                      <div className="font-bold text-white mt-0.5">{item.details.carbon_tax_cost}</div>
                    </div>
                    <div>
                      <span className="text-emerald-300/80">Total Journey Cost:</span>
                      <div className="font-extrabold text-emerald-200 text-sm mt-0.5">{item.details.total_cost_journey || item.total_cost}</div>
                    </div>
                    <div>
                      <span className="text-emerald-300/80">Total Cost Range:</span>
                      <div className="font-bold text-white mt-0.5">{item.details.total_cost_range}</div>
                    </div>
                  </div>
                </div>

                {/* 2. Cost Breakdown Grid */}
                <div className="bg-slate-50/90 rounded-xl p-4 border border-slate-200">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center">
                      <Banknote className="w-4 h-4 text-emerald-600 mr-1.5" />
                      Voyage Cost Structure Breakdown
                    </span>
                    <span className="text-xs font-bold text-slate-700 bg-slate-200 px-2.5 py-0.5 rounded-full">
                      Total: {item.total_cost}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                      <span className="text-slate-500 font-medium">Bunker Fuel Cost</span>
                      <div className="font-extrabold text-slate-900 text-sm mt-0.5">{item.details.fuel_cost}</div>
                    </div>

                    <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                      <span className="text-slate-500 font-medium">Regional Carbon Tax</span>
                      <div className="font-extrabold text-amber-700 text-sm mt-0.5">{item.details.carbon_tax_cost}</div>
                    </div>

                    <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                      <span className="text-slate-500 font-medium">Late Arrival Demurrage</span>
                      <div className="font-extrabold text-emerald-700 text-sm mt-0.5">{item.details.late_fee}</div>
                    </div>

                    <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                      <span className="text-slate-500 font-medium">Port & Canal Dues</span>
                      <div className="font-extrabold text-slate-900 text-sm mt-0.5">{item.details.port_charges}</div>
                    </div>
                  </div>
                </div>

                {/* 3. Emissions & Environmental Impact */}
                <div className="bg-emerald-50/50 rounded-xl p-4 border border-emerald-200">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-emerald-200">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center">
                      <Leaf className="w-4 h-4 text-emerald-600 mr-1.5" />
                      Atmospheric Greenhouse Gas (GHG) Profile
                    </span>
                    <span className="text-xs font-semibold text-emerald-700">
                      Expected Net Savings: {item.details.expected_savings}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="bg-white p-2.5 rounded-lg border border-emerald-100 flex items-center justify-between">
                      <span className="text-slate-600">Total Lifecycle CO₂:</span>
                      <strong className="text-slate-900 font-bold">{item.details.co2_breakdown}</strong>
                    </div>

                    <div className="bg-white p-2.5 rounded-lg border border-emerald-100 flex items-center justify-between">
                      <span className="text-slate-600">NOₓ Particulates:</span>
                      <strong className="text-slate-900 font-bold">{item.details.nox_emissions}</strong>
                    </div>

                    <div className="bg-white p-2.5 rounded-lg border border-emerald-100 flex items-center justify-between">
                      <span className="text-slate-600">SOₓ Particulates:</span>
                      <strong className="text-slate-900 font-bold">{item.details.sox_emissions}</strong>
                    </div>
                  </div>
                </div>

                {/* 4. Operational Telemetry */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50/60 p-3 rounded-xl border border-slate-100 text-xs">
                  <div className="flex items-center space-x-2 text-slate-700">
                    <Fuel className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span>Fuel: <strong className="font-semibold text-slate-900">{item.details.fuel_used}</strong></span>
                  </div>

                  <div className="flex items-center space-x-2 text-slate-700">
                    <Navigation className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span>Dist: <strong className="font-semibold text-slate-900">{item.details.distance}</strong></span>
                  </div>

                  <div className="flex items-center space-x-2 text-slate-700">
                    <Gauge className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span>Speed: <strong className="font-semibold text-slate-900">{item.details.optimum_speed}</strong></span>
                  </div>

                  <div className="flex items-center space-x-2 text-slate-700">
                    <Wind className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span>Risk: <strong className="font-semibold text-slate-900">{item.details.weather_risk}</strong></span>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
