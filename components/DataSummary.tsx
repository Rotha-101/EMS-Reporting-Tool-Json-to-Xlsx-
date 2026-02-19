
import React from 'react';
import { EmsRecord } from '../types';
import { Calendar, Clock, Database, Activity, Cpu } from 'lucide-react';

interface DataSummaryProps {
  records: EmsRecord[];
}

export const DataSummary: React.FC<DataSummaryProps> = ({ records }) => {
  if (records.length === 0) return null;

  const startTime = records[0].datetime;
  const endTime = records[records.length - 1].datetime;
  const dataPoints = records.length * 3 * 3;

  const StatBox = ({ icon: Icon, label, value, colorClass }: any) => (
    <div className="flex-1 bg-slate-900/60 border ems-border rounded-lg px-3 py-2 flex items-center gap-3 hover:bg-slate-800/40 transition-colors">
      <div className={`p-1.5 rounded ${colorClass} bg-opacity-10 shrink-0`}>
        <Icon size={14} className={colorClass.replace('bg-', 'text-')} />
      </div>
      <div className="min-w-0">
        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-tighter truncate">{label}</p>
        <p className="text-xs font-mono font-medium text-slate-200 truncate tabular-nums">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 mb-6">
      <StatBox 
        icon={Database} 
        label="Operational Logs" 
        value={`${records.length} MSG`} 
        colorClass="bg-blue-500" 
      />
      <StatBox 
        icon={Activity} 
        label="Telemetry Points" 
        value={dataPoints.toLocaleString()} 
        colorClass="bg-purple-500" 
      />
      <StatBox 
        icon={Calendar} 
        label="Sync Start" 
        value={startTime} 
        colorClass="bg-emerald-500" 
      />
      <StatBox 
        icon={Clock} 
        label="Sync End" 
        value={endTime} 
        colorClass="bg-amber-500" 
      />
      <StatBox 
        icon={Cpu} 
        label="Engine State" 
        value="IDLE / READY" 
        colorClass="bg-slate-500" 
      />
    </div>
  );
};
