
import React from 'react';
import { ValidationStatus } from '../types';
import { CheckCircle2, XCircle, Loader2, Info } from 'lucide-react';

interface StatusBadgeProps {
  status: ValidationStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  switch (status) {
    case ValidationStatus.PASS:
      return (
        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full text-xs font-semibold tracking-wider">
          <CheckCircle2 size={14} />
          VALIDATION PASS
        </div>
      );
    case ValidationStatus.FAIL:
      return (
        <div className="flex items-center gap-2 px-3 py-1 bg-rose-500/10 border border-rose-500/30 text-rose-400 rounded-full text-xs font-semibold tracking-wider">
          <XCircle size={14} />
          VALIDATION FAIL
        </div>
      );
    case ValidationStatus.PROCESSING:
      return (
        <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-full text-xs font-semibold tracking-wider">
          <Loader2 size={14} className="animate-spin" />
          PROCESSING
        </div>
      );
    default:
      return (
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-500/10 border border-slate-500/30 text-slate-400 rounded-full text-xs font-semibold tracking-wider">
          <Info size={14} />
          IDLE
        </div>
      );
  }
};
