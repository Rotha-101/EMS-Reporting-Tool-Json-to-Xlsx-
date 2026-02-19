
import React, { useState, useEffect } from 'react';
import { Activity, ShieldCheck, Clock as ClockIcon } from 'lucide-react';

export const Header: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="py-6 border-b ems-border mb-8 bg-slate-900/20">
      <div className="max-w-[1800px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center ems-glow">
            <Activity className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              SENTINEL EMS <span className="text-blue-500 font-light text-[10px] bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 uppercase tracking-tighter">OPERATIONAL ENGINE</span>
            </h1>
            <p className="text-slate-500 text-[10px] uppercase tracking-widest font-medium">Telemetry Extraction Unit v1.0.4</p>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="hidden xl:flex items-center gap-6 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-emerald-500" />
              <span className="text-slate-400">STRICT VALIDATION ACTIVE</span>
            </div>
            <div className="w-px h-3 bg-slate-800"></div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-slate-400">CORE SYSTEM STABLE</span>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-900/50 border ems-border px-4 py-2 rounded-lg">
            <ClockIcon size={14} className="text-blue-500" />
            <span className="text-sm font-mono text-slate-300 tabular-nums">
              {time.toLocaleTimeString('en-US', { hour12: false })}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
