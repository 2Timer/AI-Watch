import React, { useState } from 'react';
import { ModuleType, NavItem } from '../types';
import { 
    Lightbulb, 
    TrendingUp, 
    PieChart, 
    Telescope, 
    Database, 
    Code 
} from 'lucide-react';

interface SidebarProps {
    activeModule: ModuleType;
    onModuleChange: (module: ModuleType) => void;
}

const navItems: NavItem[] = [
    { id: ModuleType.NEXUS_BI, label: 'Nexus BI', icon: Lightbulb, description: 'Intelligent Analytics & Insights' },
    { id: ModuleType.PREDICTIVE_FLOW, label: 'Predictive Flow', icon: TrendingUp, description: 'Demand Forecasting Engine' },
    { id: ModuleType.CAMPAIGN_PILOT, label: 'Campaign Pilot', icon: PieChart, description: 'Marketing ROI Optimizer' },
    { id: ModuleType.HORIZON_SCAN, label: 'Horizon Scan', icon: Telescope, description: 'Market Trend Foresight' },
    { id: ModuleType.DATA_NUCLEUS, label: 'Data Nucleus', icon: Database, description: 'Enterprise Data Operations' },
    { id: ModuleType.NEURAL_FORGE, label: 'Neural Forge', icon: Code, description: 'ML Model Development' },
];

const Sidebar: React.FC<SidebarProps> = ({ activeModule, onModuleChange }) => {
  const [hoveredItem, setHoveredItem] = useState<NavItem | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{top: number, left: number} | null>(null);

  const handleMouseEnter = (e: React.MouseEvent, item: NavItem) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
        top: rect.top + (rect.height / 2),
        left: rect.right + 12 // Gap from the sidebar
    });
    setHoveredItem(item);
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  return (
    <div 
        className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col py-6 gap-2 h-full overflow-y-auto relative custom-scrollbar"
        onScroll={() => setHoveredItem(null)}
    >
        <div className="px-6 mb-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Modules</div>
        
        <div className="flex flex-col gap-2 px-3">
            {navItems.map((item) => {
                const isActive = activeModule === item.id;
                const Icon = item.icon;
                
                return (
                    <label 
                        key={item.id} 
                        onMouseEnter={(e) => handleMouseEnter(e, item)}
                        onMouseLeave={handleMouseLeave}
                        className={`
                            relative cursor-pointer group flex items-center gap-4 p-3 rounded-xl transition-all duration-300 ease-out
                            ${isActive ? 'bg-slate-800 shadow-inner border border-slate-700' : 'hover:bg-slate-800/60 border border-transparent hover:border-slate-700/30'}
                        `}
                    >
                        {/* Hidden Radio Input */}
                        <input 
                            type="radio" 
                            name="module-nav" 
                            value={item.id}
                            checked={isActive}
                            onChange={() => onModuleChange(item.id)}
                            className="hidden" 
                        />
                        
                        {/* Custom Radio Circle Indicator */}
                        <div className={`w-1.5 h-8 rounded-full transition-colors duration-300 ${isActive ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'bg-slate-700 group-hover:bg-slate-600'}`}></div>

                        <div className="flex-1">
                            <div className={`flex items-center gap-2 font-medium transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                                <div className="transition-transform duration-300 ease-out group-hover:scale-110 group-hover:text-indigo-400">
                                    <Icon size={18} />
                                </div>
                                {item.label}
                            </div>
                        </div>

                        {isActive && (
                            <div className="absolute right-3 w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.8)] animate-pulse"></div>
                        )}
                    </label>
                );
            })}
        </div>
        
        <div className="mt-auto px-6">
            <div className="p-4 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700">
                <h4 className="text-sm font-semibold text-white mb-1">System Status</h4>
                <div className="flex items-center gap-2 text-xs text-green-400">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    All Systems Operational
                </div>
            </div>
        </div>

        {/* Tooltip Portal - Popover Style */}
        {hoveredItem && tooltipPos && (
            <div 
                className="fixed z-[100] bg-slate-800/95 backdrop-blur-md border border-slate-600 text-slate-100 rounded-lg pl-4 pr-5 py-3 shadow-2xl animate-[fadeIn_0.2s_ease-out] pointer-events-none min-w-[180px]"
                style={{ top: tooltipPos.top, left: tooltipPos.left, transform: 'translateY(-50%)' }}
            >
                {/* Arrow Pointer */}
                <div className="absolute top-1/2 -left-1.5 w-3 h-3 bg-slate-800 border-l border-b border-slate-600 transform rotate-45 -translate-y-1/2"></div>
                
                <div className="relative">
                    <div className="text-sm font-semibold text-indigo-400 mb-0.5">{hoveredItem.label}</div>
                    <div className="text-xs text-slate-300 leading-snug">{hoveredItem.description}</div>
                </div>
            </div>
        )}
    </div>
  );
};

export default Sidebar;