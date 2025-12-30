import React, { useState } from 'react';
import { Database, Box, Play, Timer, ArrowRight } from 'lucide-react';

const Tab1Concept: React.FC = () => {
  const [dbStatus, setDbStatus] = useState<'idle' | 'loading' | 'done'>('idle');
  const [cacheStatus, setCacheStatus] = useState<'idle' | 'loading' | 'done'>('idle');
  const [dbTime, setDbTime] = useState(0);
  const [cacheTime, setCacheTime] = useState(0);

  const simulateDB = () => {
    setDbStatus('loading');
    setDbTime(0);
    setTimeout(() => {
      setDbStatus('done');
      setDbTime(3000);
    }, 3000);
  };

  const simulateCache = () => {
    setCacheStatus('loading');
    setCacheTime(0);
    setTimeout(() => {
      setCacheStatus('done');
      setCacheTime(5);
    }, 100); // Visual delay only, functionally instant
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <Timer className="text-emerald-400" />
          The Speed Concept
        </h2>
        <p className="text-slate-300 text-lg leading-relaxed max-w-3xl">
          Caching is about trading <strong>storage capacity</strong> for <strong>speed</strong>. 
          Imagine a library vs. a backpack. The library (Database) has every book but is far away. 
          Your backpack (Cache) is small but right there with you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-8">
        {/* Database Simulation */}
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Database size={120} />
          </div>
          <h3 className="text-xl font-bold text-blue-400 mb-2 flex items-center gap-2">
            <Database size={20} /> Permanent Storage (HDD/SSD)
          </h3>
          <p className="text-slate-400 text-sm mb-6">Slow, huge capacity, persistent.</p>
          
          <div className="flex flex-col items-center justify-center min-h-[200px] border-2 border-dashed border-slate-700 rounded-lg bg-slate-900/50 mb-6">
            {dbStatus === 'idle' && <span className="text-slate-500">Ready to fetch</span>}
            {dbStatus === 'loading' && (
              <div className="flex flex-col items-center animate-pulse">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                <span className="text-blue-400 font-mono">Reading from Disk...</span>
              </div>
            )}
            {dbStatus === 'done' && (
              <div className="text-center">
                 <div className="text-3xl font-bold text-slate-200 mb-1">{dbTime}ms</div>
                 <div className="text-slate-400 text-sm">Latency</div>
              </div>
            )}
          </div>

          <button 
            onClick={simulateDB}
            disabled={dbStatus === 'loading'}
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-lg font-bold transition-all flex items-center justify-center gap-2"
          >
            {dbStatus === 'loading' ? 'Fetching...' : 'Fetch from DB'} <Play size={16} />
          </button>
        </div>

        {/* Cache Simulation */}
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Box size={120} />
          </div>
          <h3 className="text-xl font-bold text-emerald-400 mb-2 flex items-center gap-2">
            <Box size={20} /> Cache (RAM)
          </h3>
          <p className="text-slate-400 text-sm mb-6">Ultra-fast, limited capacity, volatile.</p>
          
          <div className="flex flex-col items-center justify-center min-h-[200px] border-2 border-dashed border-slate-700 rounded-lg bg-slate-900/50 mb-6">
            {cacheStatus === 'idle' && <span className="text-slate-500">Ready to fetch</span>}
            {cacheStatus === 'loading' && (
              <span className="text-emerald-400 font-bold animate-ping">FETCHING!</span>
            )}
            {cacheStatus === 'done' && (
              <div className="text-center animate-bounce-short">
                 <div className="text-5xl font-extrabold text-emerald-400 mb-1">{cacheTime}ms</div>
                 <div className="text-emerald-600 font-bold text-sm">600x FASTER!</div>
              </div>
            )}
          </div>

          <button 
            onClick={simulateCache}
            disabled={cacheStatus === 'loading'}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-lg font-bold transition-all flex items-center justify-center gap-2"
          >
            {cacheStatus === 'loading' ? 'Fetching...' : 'Fetch from Cache'} <Play size={16} />
          </button>
        </div>
      </div>
      
      {dbStatus === 'done' && cacheStatus === 'done' && (
        <div className="bg-slate-700/50 p-4 rounded-lg border-l-4 border-emerald-500 flex items-start gap-3 animate-pulse-fast">
          <ArrowRight className="text-emerald-400 mt-1 shrink-0" />
          <p className="text-slate-200">
            <strong>Key Takeaway:</strong> Caching avoids network and disk I/O, providing near-instant data retrieval.
            In a real system, this difference often means your website loads in 0.5s instead of 5s.
          </p>
        </div>
      )}
    </div>
  );
};

export default Tab1Concept;