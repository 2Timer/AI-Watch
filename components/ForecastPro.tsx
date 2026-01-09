import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, Info } from 'lucide-react';
import { explainForecast } from '../services/geminiService';

const data = [
  { name: 'Jan', sales: 4000, forecast: 4100 },
  { name: 'Feb', sales: 3000, forecast: 3200 },
  { name: 'Mar', sales: 2000, forecast: 2400 },
  { name: 'Apr', sales: 2780, forecast: 2900 },
  { name: 'May', sales: 1890, forecast: 2100 },
  { name: 'Jun', sales: 2390, forecast: 2500 },
  { name: 'Jul', sales: 3490, forecast: 3600 },
  { name: 'Aug', sales: 4200, forecast: 4300 },
  { name: 'Sep', sales: null, forecast: 5100 },
  { name: 'Oct', sales: null, forecast: 5400 },
  { name: 'Nov', sales: null, forecast: 6100 },
  { name: 'Dec', sales: null, forecast: 6800 },
];

const ForecastPro: React.FC = () => {
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleExplain = async () => {
    setLoading(true);
    const summary = "Sales dipped in March and May but show a strong upward trend from August through December based on seasonality and new product launches.";
    const result = await explainForecast(summary);
    setExplanation(result);
    setLoading(false);
  };

  return (
    <div className="h-full flex flex-col gap-6 p-6 bg-slate-900 text-slate-100">
      <div className="flex justify-between items-start">
        <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
                <TrendingUp className="text-emerald-400" /> Predictive Flow
            </h2>
            <p className="text-slate-400 text-sm mt-1">ML-based Demand Forecasting Engine</p>
        </div>
        <button
            onClick={handleExplain}
            disabled={loading}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-full text-sm transition-all"
        >
            {loading ? 'Analyzing...' : 'AI Analysis'} <Info size={16} />
        </button>
      </div>

      {explanation && (
          <div className="bg-emerald-900/30 border border-emerald-500/30 p-4 rounded-lg animate-fade-in text-sm text-emerald-100">
              <span className="font-bold text-emerald-400">AI Insight:</span> {explanation}
          </div>
      )}

      <div className="flex-1 bg-slate-800/50 rounded-xl border border-slate-700 p-4">
        <h3 className="text-sm font-medium text-slate-400 mb-4">Sales vs Forecast (FY 2024)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#82ca9d" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                itemStyle={{ color: '#e2e8f0' }}
            />
            <Area type="monotone" dataKey="sales" stroke="#8884d8" fillOpacity={1} fill="url(#colorSales)" strokeWidth={3} />
            <Area type="monotone" dataKey="forecast" stroke="#82ca9d" fillOpacity={1} fill="url(#colorForecast)" strokeDasharray="5 5" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ForecastPro;