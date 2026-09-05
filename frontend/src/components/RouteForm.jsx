import React, { useState } from 'react';
import { PortAutocomplete } from './PortAutocomplete';
import { ArrowRight, Weight, Package, Sparkles, Zap, DollarSign, Leaf, Scale } from 'lucide-react';

export const RouteForm = ({ onSearch, loading }) => {
  const [fromPort, setFromPort] = useState('Port of Singapore');
  const [toPort, setToPort] = useState('Port of Rotterdam');
  const [cargoWeight, setCargoWeight] = useState('45000');
  const [cargoType, setCargoType] = useState('Container');
  const [priority, setPriority] = useState('Balanced');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fromPort || !toPort || !cargoWeight) return;

    onSearch({
      from_port: fromPort,
      to_port: toPort,
      cargo_weight: parseFloat(cargoWeight),
      cargo_type: cargoType,
      priority: priority,
    });
  };

  const priorityOptions = [
    { id: 'Balanced', label: 'Balanced', icon: Scale, desc: 'Optimal cost, speed & emissions' },
    { id: 'Cost', label: 'Lowest Cost', icon: DollarSign, desc: 'Minimize fuel & voyage expenses' },
    { id: 'Emissions', label: 'Lowest Emissions', icon: Leaf, desc: 'Prioritize green & clean fuels' },
    { id: 'Speed', label: 'Fastest Delivery', icon: Zap, desc: 'Minimize total transit days' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 mb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Voyage & Cargo Specifications</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Enter origin, destination, and cargo details to optimize fleet dispatching.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 relative">
          <PortAutocomplete
            label="From (Departure Port)"
            placeholder="Search port or country..."
            value={fromPort}
            onChange={setFromPort}
            required
          />

          <PortAutocomplete
            label="To (Destination Port)"
            placeholder="Search port or country..."
            value={toPort}
            onChange={setToPort}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Cargo Weight (Metric Tons) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Weight className="w-4 h-4 text-emerald-600" />
              </div>
              <input
                type="number"
                min="100"
                max="350000"
                step="100"
                value={cargoWeight}
                onChange={(e) => setCargoWeight(e.target.value)}
                placeholder="e.g. 45000"
                required
                className="w-full pl-10 pr-16 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-shadow shadow-sm"
              />
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-xs font-semibold text-slate-400">
                TONS
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Cargo Type <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Package className="w-4 h-4 text-emerald-600" />
              </div>
              <select
                value={cargoType}
                onChange={(e) => setCargoType(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-shadow shadow-sm appearance-none cursor-pointer"
              >
                <option value="Container">Container Goods</option>
                <option value="Bulk">Dry Bulk (Grain, Ore, Coal)</option>
                <option value="Liquid">Liquid Cargo (Crude, Chemicals, LNG)</option>
                <option value="General">General Breakbulk Cargo</option>
                <option value="Refrigerated">Refrigerated / Perishable Cargo</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
            Optimization Priority
          </label>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {priorityOptions.map((opt) => {
              const Icon = opt.icon;
              const isSelected = priority === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPriority(opt.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/80 ring-1 ring-emerald-600 text-emerald-950 shadow-sm'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-semibold">{opt.label}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1.5 line-clamp-1">{opt.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-base rounded-xl shadow-md shadow-emerald-200 hover:shadow-lg hover:shadow-emerald-300 transition-all flex items-center justify-center space-x-2.5 disabled:opacity-75 cursor-pointer"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Finding Best Options...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-emerald-100" />
                <span>Find Best Option</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
