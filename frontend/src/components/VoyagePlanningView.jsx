import React, { useState } from 'react';
import { RouteForm } from './RouteForm';
import { VoyageMap } from './VoyageMap';
import { WeatherCard } from './WeatherCard';
import { ResultsList } from './ResultsList';
import { api } from '../services/api';
import { AlertCircle, Compass, Sparkles, MapPin, ArrowDown } from 'lucide-react';

export const VoyagePlanningView = () => {
  const [resultsData, setResultsData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFindBestOption = async (formData) => {
    setError('');
    setLoading(true);

    try {
      const response = await api.getRecommendations(formData);
      setResultsData(response);
      
      setTimeout(() => {
        const resultsEl = document.getElementById('map-and-weather-section');
        if (resultsEl) {
          resultsEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } catch (err) {
      setError(err.message || 'Unable to optimize route. Please check your inputs.');
      setResultsData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Voyage Inputs Form */}
      <RouteForm onSearch={handleFindBestOption} loading={loading} />

      {/* Error Alert */}
      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start space-x-3 shadow-sm">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <strong className="font-semibold">Optimization Error: </strong>
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Results & Interactive Map / Weather Section */}
      <div id="map-and-weather-section" className="space-y-6">
        {resultsData && (
          <>
            {/* 2. Display Route on Interactive Map */}
            {resultsData.route_geometry && (
              <VoyageMap 
                routeGeometry={resultsData.route_geometry} 
                weatherSummary={resultsData.weather_summary} 
                topRecommendation={resultsData.results?.[0]}
              />
            )}

            {/* 3. Live Metocean Weather & Risk Rules Card */}
            {resultsData.weather_summary && (
              <WeatherCard weather={resultsData.weather_summary} />
            )}

            {/* 4. Display Top 10 Recommended Ships Ranked by Efficiency and Cost */}
            <ResultsList data={resultsData} loading={loading} />
          </>
        )}

        {!resultsData && !loading && (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-8 sm:p-12 text-center text-slate-500 shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mx-auto mb-4">
              <Compass className="w-7 h-7" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-800">Ready to Optimize Your Voyage</h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
              Select your departure and destination ports above, adjust cargo specifications, and click "Find Best Option" to receive the route on the map, live weather telemetry, and the top 10 ranked green fleet configurations.
            </p>
          </div>
        )}
      </div>

    </div>
  );
};
