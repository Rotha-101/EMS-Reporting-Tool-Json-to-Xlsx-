
import React from 'react';
import { EmsRecord } from '../types';
import { SUPPORTED_UNITS } from '../constants';

interface DataPreviewProps {
  records: EmsRecord[];
  activeUnits?: string[];
}

const UNIT_THEMES: Record<string, { bg: string, text: string, border: string }> = {
  'SWG01': { bg: 'bg-blue-500/[0.02]', text: 'text-blue-400', border: 'border-blue-500/10' },
  'SWG02': { bg: 'bg-cyan-500/[0.02]', text: 'text-cyan-400', border: 'border-cyan-500/10' },
  'SWG03': { bg: 'bg-amber-500/[0.02]', text: 'text-amber-400', border: 'border-amber-500/10' },
};

export const DataPreview: React.FC<DataPreviewProps> = ({ records, activeUnits = SUPPORTED_UNITS }) => {
  if (records.length === 0) return null;

  return (
    <div className="relative flex-grow flex flex-col min-h-0 bg-slate-950/20">
      <div className="absolute inset-0 overflow-auto scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
        <table className="w-full text-left border-collapse min-w-full table-fixed">
          <thead className="sticky top-0 z-20">
            {/* Primary Headers */}
            <tr className="bg-slate-900/95 backdrop-blur-md">
              <th className="w-48 px-4 py-3 text-[9px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-800/50 bg-slate-900/50">
                TEMPORAL MARKER
              </th>
              {SUPPORTED_UNITS.filter(u => activeUnits.includes(u)).map(unit => {
                const theme = UNIT_THEMES[unit] || UNIT_THEMES['SWG01'];
                return (
                  <th key={unit} colSpan={3} className={`px-4 py-3 text-[10px] font-bold ${theme.text} uppercase tracking-widest border-l border-white/[0.03] border-b border-slate-800/50 ${theme.bg}`}>
                    <div className="flex items-center gap-2">
                      <div className={`w-1 h-1 rounded-full ${theme.text.replace('text-', 'bg-')}`}></div>
                      {unit} TELEMETRY
                    </div>
                  </th>
                );
              })}
            </tr>
            {/* Secondary Metric Headers */}
            <tr className="bg-slate-900/80 backdrop-blur-sm">
              <th className="px-4 py-2 text-[8px] font-medium text-slate-600 uppercase border-b border-white/[0.02] bg-slate-900/30">
                UTC Timestamp
              </th>
              {SUPPORTED_UNITS.filter(u => activeUnits.includes(u)).map(unit => {
                const theme = UNIT_THEMES[unit] || UNIT_THEMES['SWG01'];
                return (
                  <React.Fragment key={unit}>
                    <th className={`px-4 py-2 text-[8px] font-medium text-slate-500/60 uppercase border-l border-white/[0.02] border-b border-white/[0.02] ${theme.bg}`}>P (MW)</th>
                    <th className={`px-4 py-2 text-[8px] font-medium text-slate-500/60 uppercase border-white/[0.02] border-b border-white/[0.02] ${theme.bg}`}>Q (MVAR)</th>
                    <th className={`px-4 py-2 text-[8px] font-medium text-slate-500/60 uppercase border-white/[0.02] border-b border-white/[0.02] ${theme.bg}`}>SOC (%)</th>
                  </React.Fragment>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.01]">
            {records.map((record, idx) => (
              <tr key={idx} className="hover:bg-blue-500/[0.04] transition-colors group">
                <td className="px-4 py-2.5 text-[11px] font-mono text-slate-500 whitespace-nowrap group-hover:text-slate-300 transition-colors border-r border-white/[0.01]">
                  {record.datetime}
                </td>
                {SUPPORTED_UNITS.filter(u => activeUnits.includes(u)).map(unit => {
                  const theme = UNIT_THEMES[unit] || UNIT_THEMES['SWG01'];
                  const data = record.units[unit];
                  return (
                    <React.Fragment key={unit}>
                      <td className={`px-4 py-2.5 text-[11px] font-mono border-l border-white/[0.01] tabular-nums ${data.p !== 0 ? theme.text : 'text-slate-700'}`}>
                        {data.p.toFixed(2)}
                      </td>
                      <td className={`px-4 py-2.5 text-[11px] font-mono tabular-nums ${data.q !== 0 ? theme.text : 'text-slate-700'}`}>
                        {data.q.toFixed(2)}
                      </td>
                      <td className={`px-4 py-2.5 text-[11px] font-mono tabular-nums ${data.soc !== 0 ? theme.text : 'text-slate-700'}`}>
                        {data.soc.toFixed(1)}%
                      </td>
                    </React.Fragment>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* End of buffer indicator */}
        <div className="py-12 flex flex-col items-center justify-center bg-gradient-to-b from-transparent to-slate-900/10">
          <div className="w-px h-8 bg-gradient-to-b from-slate-800 to-transparent"></div>
          <p className="mt-4 text-[9px] text-slate-600 font-mono uppercase tracking-[0.4em]">
            Operational Telemetry Segment Complete
          </p>
        </div>
      </div>
    </div>
  );
};
