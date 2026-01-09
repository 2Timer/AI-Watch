import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import InsightsPro from './components/InsightsPro';
import ForecastPro from './components/ForecastPro';
import MMXPlanner from './components/MMXPlanner';
import TrendSpotter from './components/TrendSpotter';
import DataSphere from './components/DataSphere';
import TigerML from './components/TigerML';
import { ModuleType } from './types';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleType>(ModuleType.NEXUS_BI);

  const renderContent = () => {
      switch (activeModule) {
          case ModuleType.NEXUS_BI: return <InsightsPro />;
          case ModuleType.PREDICTIVE_FLOW: return <ForecastPro />;
          case ModuleType.CAMPAIGN_PILOT: return <MMXPlanner />;
          case ModuleType.HORIZON_SCAN: return <TrendSpotter />;
          case ModuleType.DATA_NUCLEUS: return <DataSphere />;
          case ModuleType.NEURAL_FORGE: return <TigerML />;
          default: return <InsightsPro />;
      }
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeModule={activeModule} onModuleChange={setActiveModule} />
        <main className="flex-1 relative overflow-hidden bg-slate-950">
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-slate-950 to-slate-950"></div>
            <div className="h-full p-6 relative z-10">
                {/* Animated Container for Content Switching */}
                <div key={activeModule} className="h-full animate-[fadeIn_0.3s_ease-out]">
                    {renderContent()}
                </div>
            </div>
        </main>
      </div>
      
      <style>{`
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(5px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
            height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: #0f172a;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #334155;
            border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #475569;
        }
      `}</style>
    </div>
  );
};

export default App;