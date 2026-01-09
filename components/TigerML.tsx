import React, { useState } from 'react';
import { Code, Terminal, Copy, Check } from 'lucide-react';

const codeBlocks = [
    {
        id: 1,
        title: 'Auto-EDA Pipeline',
        language: 'python',
        description: 'Automated Exploratory Data Analysis script for tabular data.',
        code: `import pandas as pd
import seaborn as sns

def auto_eda(df):
    print("Shape:", df.shape)
    print("Missing Values:\\n", df.isnull().sum())
    sns.pairplot(df)
    return df.describe()`
    },
    {
        id: 2,
        title: 'LSTM Forecaster',
        language: 'python',
        description: 'Keras-based LSTM model structure for time-series.',
        code: `from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense

def build_model(input_shape):
    model = Sequential()
    model.add(LSTM(50, activation='relu', input_shape=input_shape))
    model.add(Dense(1))
    model.compile(optimizer='adam', loss='mse')
    return model`
    },
    {
        id: 3,
        title: 'Customer Segmentation K-Means',
        language: 'python',
        description: 'Standard clustering setup for customer behavior.',
        code: `from sklearn.cluster import KMeans

def segment_customers(data, k=4):
    kmeans = KMeans(n_clusters=k, random_state=42)
    clusters = kmeans.fit_predict(data)
    return clusters`
    }
];

const TigerML: React.FC = () => {
    const [selectedBlock, setSelectedBlock] = useState(codeBlocks[0]);
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(selectedBlock.code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

  return (
    <div className="h-full flex p-6 text-slate-100 gap-6 overflow-hidden">
        {/* List */}
        <div className="w-1/3 flex flex-col gap-4">
            <div>
                <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Code className="text-orange-400" /> Neural Forge
                </h2>
                <p className="text-slate-400 text-sm mt-1">Accelerator Code Library</p>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2">
                {codeBlocks.map((block) => (
                    <button
                        key={block.id}
                        onClick={() => setSelectedBlock(block)}
                        className={`w-full text-left p-4 rounded-lg border transition-all ${selectedBlock.id === block.id ? 'bg-orange-900/20 border-orange-500/50' : 'bg-slate-800/50 border-slate-700 hover:bg-slate-800'}`}
                    >
                        <div className="font-semibold text-slate-200">{block.title}</div>
                        <div className="text-xs text-slate-500 mt-1">{block.language}</div>
                    </button>
                ))}
            </div>
        </div>

        {/* Code View */}
        <div className="flex-1 bg-slate-950 rounded-xl border border-slate-800 flex flex-col overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center px-4 py-3 bg-slate-900 border-b border-slate-800">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Terminal size={16} />
                    <span className="font-mono">{selectedBlock.title}.py</span>
                </div>
                <button onClick={handleCopy} className="text-slate-400 hover:text-white transition-colors">
                    {copied ? <Check size={18} className="text-green-400"/> : <Copy size={18} />}
                </button>
            </div>
            <div className="flex-1 p-4 overflow-auto custom-scrollbar font-mono text-sm bg-slate-950">
                <div className="text-slate-500 mb-4 italic"># {selectedBlock.description}</div>
                <pre className="text-slate-300">
                    {selectedBlock.code}
                </pre>
            </div>
        </div>
    </div>
  );
};

export default TigerML;