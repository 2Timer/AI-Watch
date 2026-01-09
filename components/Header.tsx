import React from 'react';
import { MonitorPlay, Bell } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <div className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <MonitorPlay className="text-white w-5 h-5" />
        </div>
        <h1 className="font-bold text-xl tracking-tight text-white">AI Watch</h1>
        
        {/* The Bubble */}
        <div className="ml-6 hidden md:flex items-center gap-2 bg-slate-800/80 border border-slate-700 px-3 py-1 rounded-full animate-fade-in-down">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
            </span>
            <span className="text-xs font-medium text-slate-300">Enterprise Intelligence Suite</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-white transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900"></span>
        </button>
        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border border-slate-700"></div>
      </div>
    </div>
  );
};

export default Header;
