import React from 'react';
import { 
  Wind, 
  Compass, 
  Eye, 
  Thermometer, 
  Gauge, 
  Waves, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle,
  Radio,
  Info
} from 'lucide-react';

export const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const riskBadgeConfig = {
    "Low Risk": {
      bg: "bg-emerald-50 text-emerald-800 border-emerald-300 ring-emerald-500/20",
      dot: "bg-emerald-500",
      barColor: "bg-emerald-500",
      icon: CheckCircle2,
      label: "LOW RISK (Score ≤ 35)",
      desc: "Favorable sea conditions (<1.8m waves, calm winds, high visibility). Minimal drag penalty (+2.0%)."
    },
    "Medium Risk": {
      bg: "bg-amber-50 text-amber-800 border-amber-300 ring-amber-500/20",
      dot: "bg-amber-500",
      barColor: "bg-amber-500",
      icon: AlertTriangle,
      label: "MEDIUM RISK (Score 36 - 70)",
      desc: "Moderate sea swell (1.8m - 2.8m) with fresh winds. Swell drag penalty (+7.0%)."
    },
    "High Risk": {
      bg: "bg-rose-50 text-rose-800 border-rose-300 ring-rose-500/20",
      dot: "bg-rose-500",
      barColor: "bg-rose-500",
      icon: ShieldAlert,
      label: "HIGH RISK (Score > 70)",
      desc: "Severe ocean swells (>3.0m) and gale force winds (>25 kts). High drag penalty (+15.0%)."
    }
  };

  const riskLevel = weather.weather_risk_level || weather.weather_risk || "Low Risk";
  const badge = riskBadgeConfig[riskLevel] || riskBadgeConfig["Low Risk"];
  const RiskIcon = badge.icon;
  const score = weather.weather_risk_score || 28;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
      
      {/* Header with Open-Meteo Live Badge & Risk Level */}
      <div className="bg-slate-50/80 px-5 sm:px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <Wind className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                Real-Time Metocean Weather & Oceanic Sea State
              </h3>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 animate-pulse">
                <Radio className="w-2.5 h-2.5 mr-1 text-emerald-600" /> LIVE OPEN-METEO
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {weather.api_source || 'api.open-meteo.com • Live Telemetry Active'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="text-right hidden sm:block">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Weather Risk</div>
            <div className="text-sm font-extrabold text-slate-800">{score} / 100</div>
          </div>

          <span className={`inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold border ring-1 ${badge.bg}`}>
            <span className={`w-2 h-2 rounded-full mr-1.5 ${badge.dot}`} />
            <RiskIcon className="w-3.5 h-3.5 mr-1" />
            {riskLevel.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        
        {/* Risk Score Progress Meter & Rule Explanation */}
        <div className="bg-slate-50/60 p-4 rounded-xl border border-slate-100">
          <div className="flex justify-between items-center text-xs font-semibold text-slate-700 mb-1.5">
            <span>Maritime Risk Index ({badge.label})</span>
            <span className="font-bold text-slate-900">{score}% Dynamic Drag Penalty Load</span>
          </div>

          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden flex">
            <div 
              style={{ width: `${score}%` }}
              className={`h-full rounded-full transition-all duration-500 ${badge.barColor}`}
            />
          </div>

          <div className="flex items-start space-x-2 text-xs text-slate-600 mt-2.5">
            <Info className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-slate-800 font-semibold">Risk Rule Triggered: </strong>
              {weather.rule_explanation || badge.desc}
            </p>
          </div>
        </div>

        {/* 5 Core Metocean Metrics requested */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          
          {/* 1. Wind Speed */}
          <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-100 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-medium">Wind Speed</span>
              <Wind className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="mt-2">
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                {weather.wind_speed_knots} <span className="text-xs font-normal text-slate-500">kts</span>
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5 font-medium">{weather.wind_speed_kmh} km/h (10m Alt)</div>
            </div>
          </div>

          {/* 2. Wind Direction */}
          <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-100 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-medium">Wind Direction</span>
              <Compass className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="mt-2">
              <div className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight truncate">
                {weather.wind_direction}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5 font-medium">Bearing (0-360°)</div>
            </div>
          </div>

          {/* 3. Visibility */}
          <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-100 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-medium">Visibility</span>
              <Eye className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="mt-2">
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                {weather.visibility_nm} <span className="text-xs font-normal text-slate-500">NM</span>
              </div>
              <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">
                {weather.visibility_nm >= 8 ? 'Clear Horizon' : 'Restricted Vision'}
              </div>
            </div>
          </div>

          {/* 4. Temperature */}
          <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-100 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-medium">Temperature</span>
              <Thermometer className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="mt-2">
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                {weather.temperature_c}°C
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5 font-medium">
                {((weather.temperature_c * 9/5) + 32).toFixed(1)}°F (2m Surface)
              </div>
            </div>
          </div>

          {/* 5. Surface Pressure */}
          <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-100 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-medium">Surface Pressure</span>
              <Gauge className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="mt-2">
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                {weather.pressure_hpa} <span className="text-xs font-normal text-slate-500">hPa</span>
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5 font-medium">
                {weather.pressure_hpa >= 1013 ? 'Anticyclone Stable' : 'Depression Swell'}
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
