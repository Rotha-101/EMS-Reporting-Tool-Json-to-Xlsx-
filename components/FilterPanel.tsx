
import React from 'react';
import { FilterState } from '../types';
import { SUPPORTED_UNITS } from '../constants';
import { Calendar, Zap, Filter, RotateCcw, ChevronRight } from 'lucide-react';

interface FilterPanelProps {
  filters: FilterState;
  setFilters: (f: FilterState) => void;
  onReset: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ filters, setFilters, onReset }) => {
  const toggleUnit = (unit: string) => {
    const next = filters.activeUnits.includes(unit)
      ? filters.activeUnits.filter(u => u !== unit)
      : [...filters.activeUnits, unit];
    setFilters({ ...filters, activeUnits: next });
  };

  const handleDateChange = (field: 'startDate' | 'endDate', value: string) => {
    setFilters({ ...filters, [field]: value });
  };

  return (
    <div className="bg-slate-900/30 border-b ems-border px-5 py-3 flex flex-wrap items-center gap-x-8 gap-y-4 shrink-0 backdrop-blur-sm">
      {/* Date Range Group */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-[8px] font-bold text-slate-500 uppercase tracking-[0.15em] flex items-center gap-1.5">
            <Calendar size={10} className="text-blue-500/70" /> Start Bound
          </label>
          <input 
            type="datetime-local" 
            className="bg-slate-950/40 border border-slate-800 rounded px-2 py-1 text-[10px] font-mono text-slate-300 w-40 outline-none focus:border-blue-500/40 transition-all hover:bg-slate-900/60 cursor-pointer"
            style={{ colorScheme: 'dark' }}
            value={filters.startDate}
            onChange={(e) => handleDateChange('startDate', e.target.value)}
          />
        </div>
        <ChevronRight size={12} className="text-slate-700 mt-4" />
        <div className="flex flex-col gap-1">
          <label className="text-[8px] font-bold text-slate-500 uppercase tracking-[0.15em] flex items-center gap-1.5">
            <Calendar size={10} className="text-blue-500/70" /> End Bound
          </label>
          <input 
            type="datetime-local" 
            className="bg-slate-950/40 border border-slate-800 rounded px-2 py-1 text-[10px] font-mono text-slate-300 w-40 outline-none focus:border-blue-500/40 transition-all hover:bg-slate-900/60 cursor-pointer"
            style={{ colorScheme: 'dark' }}
            value={filters.endDate}
            onChange={(e) => handleDateChange('endDate', e.target.value)}
          />
        </div>
      </div>

      <div className="h-8 w-px bg-slate-800/50 hidden md:block"></div>

      {/* Unit Matrix Group */}
      <div className="flex flex-col gap-1">
        <label className="text-[8px] font-bold text-slate-500 uppercase tracking-[0.15em] flex items-center gap-1.5">
          <Filter size={10} className="text-blue-500/70" /> Unit Matrix
        </label>
        <div className="flex gap-1">
          {SUPPORTED_UNITS.map(unit => (
            <button
              key={unit}
              onClick={() => toggleUnit(unit)}
              className={`px-3 py-1 rounded-sm border text-[9px] font-bold tracking-tighter transition-all duration-300 ${
                filters.activeUnits.includes(unit)
                  ? 'bg-blue-600/10 border-blue-500/30 text-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.1)]'
                  : 'bg-slate-950/40 border-slate-800/60 text-slate-600 hover:text-slate-400'
              }`}
            >
              {unit}
            </button>
          ))}
        </div>
      </div>

      <div className="h-8 w-px bg-slate-800/50 hidden xl:block"></div>

      {/* Threshold Group */}
      <div className="flex flex-col gap-1">
        <label className="text-[8px] font-bold text-slate-500 uppercase tracking-[0.15em] flex items-center gap-1.5">
          <Zap size={10} className="text-blue-500/70" /> Load Threshold
        </label>
        <div className="relative group">
          <input 
            type="number" 
            placeholder="0.00"
            className="bg-slate-950/40 border border-slate-800 rounded pl-2 pr-8 py-1 text-[10px] font-mono text-slate-300 w-24 outline-none focus:border-blue-500/40 transition-all hover:bg-slate-900/60"
            value={filters.minP}
            onChange={(e) => setFilters({ ...filters, minP: e.target.value })}
          />
          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[7px] font-bold text-slate-600 group-hover:text-slate-500 transition-colors">MW</span>
        </div>
      </div>

      <div className="flex gap-2 ml-auto">
        <button 
          onClick={onReset}
          className="group flex items-center gap-2 px-3 py-1.5 text-slate-500 hover:text-slate-300 text-[9px] font-bold tracking-widest uppercase transition-all"
        >
          <RotateCcw size={12} className="group-hover:rotate-[-120deg] transition-transform duration-500" />
          Reset Workspace
        </button>
      </div>
    </div>
  );
};
