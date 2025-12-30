import React, { useState, useEffect } from 'react';
import { Database, Box, User, ArrowRight, XCircle, CheckCircle, BookOpen } from 'lucide-react';

const Tab2ReadPattern: React.FC = () => {
  const [cachedData, setCachedData] = useState<string | null>(null);
  const [requestStatus, setRequestStatus] = useState<'idle' | 'checking_cache' | 'cache_miss' | 'fetching_db' | 'updating_cache' | 'cache_hit'>('idle');
  const [log, setLog] = useState<string[]>([]);

  const addToLog = (msg: string) => setLog(prev => [...prev.slice(-4), msg]);

  const reset = () => {
    setCachedData(null);
    setRequestStatus('idle');
    setLog([]);
  }

  const handleRequest = async () => {
    setRequestStatus('checking_cache');
    addToLog("App: Requesting User Profile...");

    // Simulate Check Cache
    setTimeout(() => {
      if (cachedData) {
        setRequestStatus('cache_hit');
        addToLog("Cache: HIT! Returning data immediately.");
      } else {
        setRequestStatus('cache_miss');
        addToLog("Cache: MISS. Data not found.");
        
        // If miss, fetch DB
        setTimeout(() => {
          setRequestStatus('fetching_db');
          addToLog("DB: Finding User Profile...");
          
          // Return from DB and Update Cache
          setTimeout(() => {
            setRequestStatus('updating_cache');
            addToLog("App: Received data from DB. Updating Cache...");
            setCachedData("User Profile Data");
            
            setTimeout(() => {
              setRequestStatus('idle');
              addToLog("System: Cycle Complete.");
            }, 1000);
          }, 1500);
        }, 1000);
      }
    }, 800);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <BookOpen className="text-emerald-400" />
          Read Pattern: Cache-Aside
        </h2>
        <p className="text-slate-300 text-lg max-w-3xl">
          This is the standard pattern for reading data. The application first checks the cache. 
          If it's a <strong>Hit</strong>, great! If it's a <strong>Miss</strong>, the app fetches from the DB, 
          then writes the result to the cache for next time.
        </p>
      </div>

      <div className="relative bg-slate-900 border border-slate-700 rounded-xl p-8 min-h-[400px] flex flex-col justify-between">
        
        {/* Diagram Area */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          
          {/* User / App */}
          <div className="flex flex-col items-center gap-2">
            <div className={`p-4 rounded-full border-4 transition-colors duration-300 bg-slate-800 ${requestStatus !== 'idle' ? 'border-emerald-500' : 'border-slate-600'}`}>
              <User size={40} className="text-white" />
            </div>
            <span className="font-bold text-white">Application</span>
          </div>

          {/* Arrows 1 */}
          <div className="flex-1 h-1 bg-slate-700 relative mx-4">
             {requestStatus === 'checking_cache' && (
                <div className="absolute -top-3 left-0 w-full animate-pulse text-center text-xs text-yellow-400 font-mono">Checking...</div>
             )}
              {/* Animation ball */}
              {(requestStatus === 'checking_cache' || requestStatus === 'cache_hit' || requestStatus === 'updating_cache') && (
                 <div className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full transition-all duration-1000 
                  ${requestStatus === 'checking_cache' ? 'left-1/2 bg-yellow-400' : ''}
                  ${requestStatus === 'cache_hit' ? 'left-0 bg-emerald-500' : ''}
                  ${requestStatus === 'updating_cache' ? 'left-full bg-blue-400' : ''}
                 `}></div>
              )}
          </div>

          {/* Cache Node */}
          <div className={`flex flex-col items-center gap-2 transition-transform duration-300 ${requestStatus === 'checking_cache' ? 'scale-110' : ''}`}>
             <div className={`w-32 h-32 flex flex-col items-center justify-center border-4 rounded-xl transition-all duration-500
                ${requestStatus === 'cache_miss' ? 'border-red-500 bg-red-500/10 shadow-[0_0_20px_rgba(239,68,68,0.3)]' : ''}
                ${requestStatus === 'cache_hit' ? 'border-emerald-500 bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.3)]' : ''}
                ${cachedData ? 'border-emerald-500' : 'border-slate-600 bg-slate-800'}
             `}>
               <Box size={40} className={cachedData ? 'text-emerald-400' : 'text-slate-500'} />
               <span className={`text-sm font-bold mt-2 ${cachedData ? 'text-emerald-400' : 'text-slate-500'}`}>
                 {cachedData || "Empty"}
               </span>
               {requestStatus === 'cache_miss' && <span className="absolute -top-8 text-red-500 font-bold animate-bounce">MISS!</span>}
               {requestStatus === 'cache_hit' && <span className="absolute -top-8 text-emerald-500 font-bold animate-bounce">HIT!</span>}
             </div>
             <span className="font-bold text-slate-300">Cache</span>
          </div>

          {/* Arrows 2 */}
          <div className="flex-1 h-1 bg-slate-700 relative mx-4">
             {requestStatus === 'fetching_db' && (
                <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full">
                  <div className="w-full h-full bg-blue-500/50 animate-pulse"></div>
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-xs text-blue-400 font-mono">Fetching...</div>
                </div>
             )}
          </div>

          {/* DB Node */}
          <div className={`flex flex-col items-center gap-2 transition-transform duration-300 ${requestStatus === 'fetching_db' ? 'scale-110' : ''}`}>
             <div className={`w-32 h-32 flex flex-col items-center justify-center border-4 border-slate-600 bg-slate-800 rounded-xl
                ${requestStatus === 'fetching_db' ? 'border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]' : ''}
             `}>
               <Database size={40} className="text-blue-400" />
               <span className="text-sm font-bold mt-2 text-blue-400">User Data</span>
             </div>
             <span className="font-bold text-slate-300">Database</span>
          </div>

        </div>

        {/* Controls & Log */}
        <div className="mt-12 flex flex-col md:flex-row gap-6">
          <div className="flex-1 flex flex-col gap-4">
             <button
              onClick={handleRequest}
              disabled={requestStatus !== 'idle'}
              className="px-6 py-4 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-lg font-bold shadow-lg transition-all flex items-center justify-center gap-2"
             >
               {requestStatus === 'idle' ? 'Get User Profile' : 'Processing...'}
               {requestStatus === 'idle' && <ArrowRight size={18} />}
             </button>
             
             <button
              onClick={reset}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg text-sm transition-colors"
             >
               Reset Simulator
             </button>
          </div>

          <div className="flex-[2] bg-black/40 rounded-lg p-4 font-mono text-sm h-40 overflow-hidden border border-slate-700">
             <div className="text-slate-500 border-b border-slate-700 pb-2 mb-2">System Logs</div>
             <div className="flex flex-col gap-1">
                {log.length === 0 && <span className="text-slate-600 italic">Waiting for requests...</span>}
                {log.map((entry, i) => (
                  <div key={i} className="text-emerald-400/90 animate-fade-in">
                    <span className="text-slate-500 mr-2">{`>`}</span>{entry}
                  </div>
                ))}
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Tab2ReadPattern;