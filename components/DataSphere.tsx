import React from 'react';
import { Database, Server, Share2, CheckCircle, AlertCircle, Activity } from 'lucide-react';

const DataSphere: React.FC = () => {
  return (
    <div className="h-full p-6 text-slate-100 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
        <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
                <Database className="text-cyan-400" /> Data Nucleus
            </h2>
            <p className="text-slate-400 text-sm mt-1">Modern Data Foundation Suite</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 flex items-center gap-4">
                <div className="p-3 bg-green-500/20 rounded-full text-green-400">
                    <CheckCircle size={24} />
                </div>
                <div>
                    <p className="text-2xl font-bold">99.9%</p>
                    <p className="text-xs text-slate-400">Data Availability</p>
                </div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 flex items-center gap-4">
                 <div className="p-3 bg-cyan-500/20 rounded-full text-cyan-400">
                    <Activity size={24} />
                </div>
                <div>
                    <p className="text-2xl font-bold">1.2 TB</p>
                    <p className="text-xs text-slate-400">Daily Ingestion</p>
                </div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 flex items-center gap-4">
                 <div className="p-3 bg-amber-500/20 rounded-full text-amber-400">
                    <AlertCircle size={24} />
                </div>
                <div>
                    <p className="text-2xl font-bold">3</p>
                    <p className="text-xs text-slate-400">Pending Anomalies</p>
                </div>
            </div>
        </div>

        {/* Pipeline Visualizer */}
        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl relative overflow-hidden p-8 flex items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-900 to-slate-900 pointer-events-none"></div>
            
            <div className="relative z-10 flex items-center gap-8 md:gap-16 w-full justify-center">
                {/* Source */}
                <div className="flex flex-col items-center gap-3 group">
                    <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-600 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.1)] group-hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all">
                        <Server className="text-slate-400 group-hover:text-cyan-400" size={32} />
                    </div>
                    <p className="text-xs font-medium text-slate-500 group-hover:text-cyan-400">Raw Sources</p>
                </div>

                {/* Connector */}
                <div className="h-1 flex-1 bg-slate-800 relative max-w-[100px]">
                    <div className="absolute inset-0 bg-cyan-500/50 w-1/2 animate-[shimmer_2s_infinite] bg-[length:200%_100%]"></div>
                </div>

                {/* Lake */}
                <div className="flex flex-col items-center gap-3 group">
                    <div className="w-20 h-20 rounded-full bg-slate-800 border-2 border-cyan-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.2)] relative">
                         <div className="absolute inset-0 rounded-full border border-cyan-500/50 animate-ping opacity-20"></div>
                        <Database className="text-cyan-400" size={36} />
                    </div>
                    <p className="text-xs font-medium text-cyan-400">Data Lake</p>
                </div>

                 {/* Connector */}
                 <div className="h-1 flex-1 bg-slate-800 relative max-w-[100px]">
                    <div className="absolute inset-0 bg-cyan-500/50 w-full animate-[shimmer_2s_infinite_0.5s]"></div>
                </div>

                {/* Warehouse */}
                <div className="flex flex-col items-center gap-3 group">
                     <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-600 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.1)] group-hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all">
                        <Share2 className="text-slate-400 group-hover:text-cyan-400" size={32} />
                    </div>
                    <p className="text-xs font-medium text-slate-500 group-hover:text-cyan-400">Warehouse</p>
                </div>
            </div>
        </div>
    </div>
  );
};

export default DataSphere;