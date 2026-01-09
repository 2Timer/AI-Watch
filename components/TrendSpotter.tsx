import React, { useState } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Telescope, RefreshCw, ArrowRight } from 'lucide-react';
import { getTrendAnalysis } from '../services/geminiService';
import { TrendItem } from '../types';

const TrendSpotter: React.FC = () => {
  const [industry, setIndustry] = useState('Retail');
  const [trends, setTrends] = useState<TrendItem[]>([
    { trend: "Hyper-Personalization", impact: "High", probability: "High" },
    { trend: "Sustainable Supply Chains", impact: "Medium", probability: "High" },
    { trend: "Voice Commerce", impact: "Medium", probability: "Medium" }
  ]);
  const [loading, setLoading] = useState(false);

  const radarData = [
    { subject: 'Tech Readiness', A: 120, fullMark: 150 },
    { subject: 'Consumer Demand', A: 98, fullMark: 150 },
    { subject: 'Reg. Impact', A: 86, fullMark: 150 },
    { subject: 'Cost Efficiency', A: 99, fullMark: 150 },
    { subject: 'Scalability', A: 85, fullMark: 150 },
    { subject: 'Competitor Adoption', A: 65, fullMark: 150 },
  ];

  const handleScan = async () => {
      setLoading(true);
      const resultStr = await getTrendAnalysis(industry);
      try {
          const parsed = JSON.parse(resultStr);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setTrends(parsed);
          }
      } catch (e) {
          console.error("Failed to parse trends", e);
      }
      setLoading(false);
  };

  return (
    <div className="h-full p-6 text-slate-100 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
       <div className="flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
                <Telescope className="text-purple-400" /> Horizon Scan
            </h2>
            <p className="text-slate-400 text-sm mt-1">External Data Scanner & Predictive Strategy</p>
        </div>
       </div>

       <div className="bg-slate-800/30 border border-slate-700 p-4 rounded-xl flex gap-4 items-end">
            <div className="flex-1">
                <label className="block text-xs text-slate-400 mb-1">Target Industry</label>
                <select 
                    value={industry} 
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-500"
                >
                    <option value="Retail">Retail & CPG</option>
                    <option value="Finance">Banking & Finance</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Manufacturing">Manufacturing</option>
                    <option value="Automotive">Automotive</option>
                </select>
            </div>
            <button 
                onClick={handleScan}
                disabled={loading}
                className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
                {loading ? <RefreshCw className="animate-spin" size={18} /> : <Telescope size={18}/>}
                {loading ? 'Scanning...' : 'Scan Market'}
            </button>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
           {/* Trend Cards */}
           <div className="md:col-span-2 space-y-4">
                <h3 className="text-sm font-medium text-slate-400">Detected Trends</h3>
                <div className="grid grid-cols-1 gap-4">
                    {trends.map((t, i) => (
                        <div key={i} className="bg-slate-800/50 border border-slate-700 p-4 rounded-lg hover:border-purple-500/50 transition-colors group">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="font-semibold text-lg text-slate-200 group-hover:text-purple-300 transition-colors">{t.trend}</h4>
                                    <div className="flex gap-3 mt-2">
                                        <span className="text-xs bg-slate-900 px-2 py-1 rounded text-slate-400">Impact: <span className="text-white">{t.impact}</span></span>
                                        <span className="text-xs bg-slate-900 px-2 py-1 rounded text-slate-400">Prob: <span className="text-white">{t.probability}</span></span>
                                    </div>
                                </div>
                                <ArrowRight className="text-slate-600 group-hover:text-purple-400 transition-colors" />
                            </div>
                        </div>
                    ))}
                </div>
           </div>

           {/* Radar Chart */}
           <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 flex flex-col">
                <h3 className="text-sm font-medium text-slate-400 mb-2">Trend Readiness Score</h3>
                <div className="flex-1 min-h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                            <PolarGrid stroke="#334155" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                            <Radar name="Readiness" dataKey="A" stroke="#c084fc" strokeWidth={2} fill="#c084fc" fillOpacity={0.3} />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
           </div>
       </div>
    </div>
  );
};

export default TrendSpotter;