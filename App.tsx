
import React, { useState, useCallback, useRef, useMemo } from 'react';
import { Header } from './components/Header';
import { StatusBadge } from './components/StatusBadge';
import { DataPreview } from './components/DataPreview';
import { DataSummary } from './components/DataSummary';
import { FilterPanel } from './components/FilterPanel';
import { EmsParser } from './services/emsParser';
import { ExportService } from './services/exportService';
import { ValidationStatus, EmsRecord, FilterState } from './types';
import { SUPPORTED_UNITS } from './constants';
import { 
  FileJson, 
  Upload, 
  Download, 
  AlertTriangle, 
  FileSpreadsheet, 
  Trash2,
  Table,
  Activity,
  Layers,
  Terminal,
  SearchX
} from 'lucide-react';

const INITIAL_FILTERS: FilterState = {
  startDate: '',
  endDate: '',
  activeUnits: SUPPORTED_UNITS,
  minP: ''
};

const App: React.FC = () => {
  const [status, setStatus] = useState<ValidationStatus>(ValidationStatus.IDLE);
  const [error, setError] = useState<string | null>(null);
  const [records, setRecords] = useState<EmsRecord[]>([]);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const processFile = (file: File) => {
    if (file.type !== 'application/json' && !file.name.endsWith('.json')) {
      setError('Invalid file type. Only JSON files are supported.');
      setStatus(ValidationStatus.FAIL);
      return;
    }

    setFileName(file.name);
    setFileSize(formatFileSize(file.size));
    setStatus(ValidationStatus.PROCESSING);
    setError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        const result = EmsParser.parse(json);
        
        setStatus(result.status);
        if (result.status === ValidationStatus.PASS) {
          setRecords(result.records);
        } else {
          setError(result.error || 'Failed to parse JSON.');
        }
      } catch (err) {
        setStatus(ValidationStatus.FAIL);
        setError('Malformed JSON file. Please provide a valid JSON structure.');
      }
    };
    reader.onerror = () => {
      setStatus(ValidationStatus.FAIL);
      setError('Error reading file.');
    };
    reader.readAsText(file);
  };

  const filteredRecords = useMemo(() => {
    return records.filter(record => {
      const recordTs = record.datetime.replace(' ', 'T').slice(0, 16);
      if (filters.startDate && recordTs < filters.startDate) return false;
      if (filters.endDate && recordTs > filters.endDate) return false;
      
      if (filters.minP) {
        const limit = parseFloat(filters.minP);
        if (!isNaN(limit)) {
          const hasSignificantLoad = Object.values(record.units).some(u => Math.abs(u.p) >= limit);
          if (!hasSignificantLoad) return false;
        }
      }
      return true;
    });
  }, [records, filters]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, []);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const reset = () => {
    setStatus(ValidationStatus.IDLE);
    setError(null);
    setRecords([]);
    setFilters(INITIAL_FILTERS);
    setFileName(null);
    setFileSize(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleExportXLSX = () => {
    if (filteredRecords.length > 0) ExportService.downloadXLSX(filteredRecords, `EMS_Report_Filtered_${new Date().toISOString().split('T')[0]}`);
  };

  const handleExportCSV = () => {
    if (filteredRecords.length > 0) ExportService.downloadCSV(filteredRecords, `EMS_Report_Filtered_${new Date().toISOString().split('T')[0]}`);
  };

  return (
    <div className="min-h-screen flex flex-col ems-gradient selection:bg-blue-500/30">
      <Header />
      
      <main className="max-w-[1800px] mx-auto px-6 w-full flex-grow pb-12 overflow-hidden flex flex-col">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-grow">
          
          {/* Left Panel: Sidebar / Control */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900/60 p-5 rounded-xl border ems-border backdrop-blur-md shadow-xl">
              <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-5 flex items-center gap-2">
                <Terminal size={12} className="text-blue-500" /> SOURCE INGESTION
              </h2>
              
              <div 
                className={`relative border border-dashed rounded-lg p-6 transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer
                  ${status === ValidationStatus.IDLE ? 'border-slate-700 hover:border-blue-500/40 hover:bg-slate-800/40' : ''}
                  ${status === ValidationStatus.PASS ? 'border-emerald-500/30 bg-emerald-500/5' : ''}
                  ${status === ValidationStatus.FAIL ? 'border-rose-500/30 bg-rose-500/5' : ''}
                  ${status === ValidationStatus.PROCESSING ? 'border-blue-500/30 bg-blue-500/5 animate-pulse' : ''}
                `}
                onDragOver={(e) => e.preventDefault()}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept=".json" 
                  onChange={onFileChange} 
                />
                
                {status === ValidationStatus.IDLE ? (
                  <>
                    <div className="w-12 h-12 bg-slate-800/50 rounded-full flex items-center justify-center mb-3">
                      <FileJson className="text-slate-500" size={24} />
                    </div>
                    <p className="text-slate-300 text-xs font-medium mb-1 tracking-tight">DROP TELEGRAM JSON</p>
                    <p className="text-slate-600 text-[10px] uppercase tracking-tighter">Strict Operational Schema</p>
                  </>
                ) : (
                  <div className="flex items-center gap-3 w-full">
                    <div className={`w-10 h-10 rounded flex items-center justify-center
                      ${status === ValidationStatus.PASS ? 'bg-emerald-500/20 text-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.1)]' : ''}
                      ${status === ValidationStatus.FAIL ? 'bg-rose-500/20 text-rose-500' : ''}
                      ${status === ValidationStatus.PROCESSING ? 'bg-blue-500/20 text-blue-500' : 'bg-slate-700 text-slate-400'}
                    `}>
                      <FileJson size={20} />
                    </div>
                    <div className="text-left overflow-hidden flex-1">
                      <p className="text-white font-medium truncate text-xs">{fileName}</p>
                      <p className="text-slate-500 text-[9px] font-mono uppercase tracking-tighter">{fileSize}</p>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); reset(); }}
                      className="p-1.5 hover:bg-white/10 rounded-full text-slate-500 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-6 border-t ems-border">
                <div className="flex justify-between items-center mb-5">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">ENGINE AUTH</span>
                  <StatusBadge status={status} />
                </div>

                {error && (
                  <div className="bg-rose-500/10 border border-rose-500/20 rounded-lg p-3 mb-5 animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="text-rose-500 shrink-0 mt-0.5" size={14} />
                      <div>
                        <p className="text-rose-400 text-[10px] font-bold uppercase tracking-tight">PARSER_EXCEPTION</p>
                        <p className="text-rose-400/80 text-[10px] mt-0.5 leading-relaxed">{error}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-2">
                  <button
                    disabled={status !== ValidationStatus.PASS || filteredRecords.length === 0}
                    onClick={handleExportXLSX}
                    className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 rounded-lg font-bold text-xs tracking-[0.1em] text-white transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20 uppercase"
                  >
                    <FileSpreadsheet size={16} />
                    GENERATE XLSX
                  </button>
                  <button
                    disabled={status !== ValidationStatus.PASS || filteredRecords.length === 0}
                    onClick={handleExportCSV}
                    className="w-full py-2.5 px-4 bg-slate-200 hover:bg-white disabled:bg-slate-800 disabled:text-slate-600 rounded-lg font-bold text-xs tracking-[0.1em] text-slate-900 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-black/20 uppercase"
                  >
                    <Download size={16} />
                    GENERATE CSV
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/40 p-5 rounded-xl border ems-border">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <AlertTriangle size={12} className="text-amber-500" /> SYSTEM CONSTRAINTS
              </h3>
              <div className="space-y-3">
                <div className="bg-slate-900/60 p-2 rounded border border-slate-800/50">
                  <p className="text-[9px] text-slate-500 uppercase mb-1">Target Mapping</p>
                  <div className="flex gap-1">
                    {SUPPORTED_UNITS.map(u => (
                      <span key={u} className="text-[9px] font-mono bg-blue-500/10 text-blue-400 px-1.5 py-0.5 rounded border border-blue-500/20">{u}</span>
                    ))}
                  </div>
                </div>
                <ul className="space-y-2">
                  <li className="flex gap-2 text-[10px] text-slate-500 leading-tight">
                    <span className="text-blue-500 font-bold">»</span> 
                    <span>Strict Entity Pattern: <code className="text-slate-400">#HASHTAG</code> + <code className="text-slate-400">PLAIN</code></span>
                  </li>
                  <li className="flex gap-2 text-[10px] text-slate-500 leading-tight">
                    <span className="text-blue-500 font-bold">»</span> 
                    <span>Required Fields: <code className="text-slate-400">P, Q, SOC</code> values</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Panel: Data Workspace */}
          <div className="lg:col-span-3 flex flex-col min-h-0">
            {records.length > 0 && <DataSummary records={filteredRecords} />}
            
            <div className="bg-slate-900/30 rounded-xl border ems-border backdrop-blur-md flex-grow flex flex-col shadow-2xl overflow-hidden ring-1 ring-white/[0.02]">
              <div className="p-5 border-b ems-border shrink-0 flex items-center justify-between bg-slate-900/40">
                <div className="flex items-center gap-4">
                  <h2 className="text-[10px] font-bold text-slate-200 uppercase tracking-[0.25em] flex items-center gap-2.5">
                    <Table size={14} className="text-blue-500" /> WORKSPACE PREVIEW
                  </h2>
                  <div className="h-4 w-px bg-slate-800"></div>
                  {records.length > 0 && (
                    <div className="flex items-center gap-2.5 text-[9px] font-mono text-emerald-400 uppercase tracking-tighter">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                      {filteredRecords.length === records.length ? 'OPERATIONAL BUFFER SYNCED' : 'FILTERED STREAM ACTIVE'}
                    </div>
                  )}
                </div>
                {records.length > 0 && (
                  <div className="flex items-center gap-5 text-[9px] text-slate-500 font-mono tracking-widest uppercase">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-600">ROWS:</span>
                      <span className="text-slate-300 font-bold">{filteredRecords.length}</span>
                      <span className="text-slate-700">/</span>
                      <span className="text-slate-500">{records.length}</span>
                    </div>
                    <Layers size={12} className="opacity-40" />
                  </div>
                )}
              </div>

              {records.length > 0 && (
                <FilterPanel 
                  filters={filters} 
                  setFilters={setFilters} 
                  onReset={() => setFilters(INITIAL_FILTERS)} 
                />
              )}

              <div className="flex-grow flex flex-col min-h-0 overflow-hidden relative">
                {records.length > 0 ? (
                  filteredRecords.length > 0 ? (
                    <DataPreview 
                      records={filteredRecords} 
                      activeUnits={filters.activeUnits}
                    />
                  ) : (
                    <div className="flex-grow flex flex-col items-center justify-center text-slate-700 bg-slate-950/20">
                      <SearchX size={40} className="mb-4 opacity-10" />
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">No Matches Found</p>
                      <p className="text-[9px] mt-1 opacity-20 uppercase tracking-widest">Adjust Temporal or Load filters to reveal data</p>
                    </div>
                  )
                ) : (
                  <div className="flex-grow flex flex-col items-center justify-center text-slate-700 bg-slate-950/20">
                    <Activity size={48} className="mb-4 opacity-10 animate-pulse" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">Operational Buffer Empty</p>
                    <p className="text-[9px] mt-1 opacity-20 uppercase tracking-widest text-center px-12">
                      Upload a high-fidelity JSON telemetry input to populate workspace
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </main>

      <footer className="py-4 border-t ems-border bg-slate-950/60 text-center text-[9px] text-slate-600 font-mono tracking-[0.35em] uppercase">
        SENTINEL EMS SOLUTIONS — SECURE OPERATIONAL TELEMETRY PROCESSING — NODE: {Math.random().toString(36).substring(2, 7).toUpperCase()}
      </footer>
    </div>
  );
};

export default App;
