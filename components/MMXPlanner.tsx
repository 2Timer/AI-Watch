import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { PieChart as PieIcon, DollarSign, Target } from 'lucide-react';

const initialData = [
  { name: 'Social Media', value: 400, color: '#6366f1' },
  { name: 'TV Ads', value: 300, color: '#ec4899' },
  { name: 'Search', value: 300, color: '#14b8a6' },
  { name: 'Email', value: 200, color: '#f59e0b' },
];

const MMXPlanner: React.FC = () => {
  const [budget, setBudget] = useState(1200000);
  const [roiFactor, setRoiFactor] = useState(3.5);

  const roiData = [
      { name: 'Q1', spend: 240, return: 240 * 3.2 },
      { name: 'Q2', spend: 300, return: 300 * 3.4 },
      { name: 'Q3', spend: 280, return: 280 * 3.1 },
      { name: 'Q4 (Proj)', spend: budget / 4000, return: (budget / 4000) * roiFactor },
  ];

  return (
    <div className="h-full p-6 text-slate-100 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between">
            <div>
                <h2 className="text-2xl font-bold flex items-center gap-2">
                    <PieIcon className="text-pink-500" /> Campaign Pilot
                </h2>
                <p className="text-slate-400 text-sm mt-1">Marketing Mix Modeling & ROI Optimization</p>
            </div>
            <div className="flex gap-4 bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
                <div className="text-right">
                    <p className="text-xs text-slate-400">Total Budget</p>
                    <p className="font-mono font-bold text-lg text-pink-400">${(budget).toLocaleString()}</p>
                </div>
                 <div className="w-px bg-slate-600 h-full mx-2"></div>
                <div className="text-right">
                    <p className="text-xs text-slate-400">Proj. ROI</p>
                    <p className="font-mono font-bold text-lg text-emerald-400">{roiFactor}x</p>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[400px]">
            {/* Channel Distribution */}
            <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4 flex flex-col">
                <h3 className="text-sm font-medium text-slate-300 mb-2">Spend Allocation</h3>
                <div className="flex-1">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={initialData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={100}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {initialData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} />
                            <Legend verticalAlign="bottom" height={36}/>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

             {/* ROI Chart */}
             <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4 flex flex-col">
                <h3 className="text-sm font-medium text-slate-300 mb-2">Spend vs Return</h3>
                <div className="flex-1">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={roiData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}k`} />
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} cursor={{fill: '#334155', opacity: 0.4}}/>
                            <Legend />
                            <Bar dataKey="spend" name="Ad Spend" fill="#6366f1" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="return" name="Revenue Return" fill="#10b981" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>

        {/* Controls */}
        <div className="bg-slate-800/30 rounded-xl border border-slate-700 p-6">
            <h3 className="text-sm font-medium text-slate-300 mb-4 flex items-center gap-2"><Target size={16}/> Simulation Controls</h3>
            <div className="space-y-6">
                <div>
                    <div className="flex justify-between mb-2">
                        <label className="text-xs text-slate-400">Adjust Total Budget</label>
                        <span className="text-xs font-mono text-slate-200">${budget.toLocaleString()}</span>
                    </div>
                    <input 
                        type="range" 
                        min="500000" 
                        max="5000000" 
                        step="100000" 
                        value={budget}
                        onChange={(e) => setBudget(Number(e.target.value))}
                        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-pink-500"
                    />
                </div>
                 <div>
                    <div className="flex justify-between mb-2">
                        <label className="text-xs text-slate-400">Expected ROI Efficiency</label>
                        <span className="text-xs font-mono text-slate-200">{roiFactor}x</span>
                    </div>
                    <input 
                        type="range" 
                        min="1.0" 
                        max="10.0" 
                        step="0.1" 
                        value={roiFactor}
                        onChange={(e) => setRoiFactor(Number(e.target.value))}
                        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    />
                </div>
            </div>
        </div>
    </div>
  );
};

export default MMXPlanner;