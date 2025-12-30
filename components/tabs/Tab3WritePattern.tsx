import React, { useState } from 'react';
import { Database, Box, User, ArrowRight, Save, Check } from 'lucide-react';

const Tab3WritePattern: React.FC = () => {
  const [strategy, setStrategy] = useState<'through' | 'back'>('through');
  const [status, setStatus] = useState<'idle' | 'writing' | 'success'>('idle');
  const [dbSyncStatus, setDbSyncStatus] = useState<'synced' | 'pending' | 'syncing'>('synced');

  const handleSave = () => {
    setStatus('writing');
    
    if (strategy === 'through') {
      setDbSyncStatus('syncing');
      // Simulate slow concurrent write
      setTimeout(() => {
        setStatus('success');
        setDbSyncStatus('synced');
        setTimeout(() => setStatus('idle'), 2000);
      }, 2500);
    } else {
      // Write-Back: Fast success, slow sync
      setDbSyncStatus('pending');
      setTimeout(() => {
        setStatus('success'); // Return success to user quickly
        
        // Background sync
        setTimeout(() => {
          setDbSyncStatus('syncing');
          setTimeout(() => {
            setDbSyncStatus('synced');
            setStatus('idle');
          }, 2000);
        }, 1000);
      }, 500);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <Database className="text-emerald-400" />
          Write Patterns
        </h2>
        <p className="text-slate-300 text-lg max-w-3xl">
          When data changes, we must update both the Cache and the Database. 
          <br/>
          <span className="text-emerald-400 font-bold">Write-Through</span> is safe but waits for the DB. 
          <span className="text-yellow-400 font-bold ml-2">Write-Back</span> is fast but risky (data lives only in cache briefly).
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Control Panel */}
        <div className="md:col-span-1 space-y-6">
           <div className="bg-slate-900 border border-slate-700 p-4 rounded-xl">
             <h3 className="text-slate-400 font-bold text-sm uppercase mb-4">Select Strategy</h3>
             <div className="flex flex-col gap-3">
               <button
                onClick={() => setStrategy('through')}
                className={`p-3 rounded-lg border text-left transition-all ${strategy === 'through' ? 'border-emerald-500 bg-emerald-500/10 text-white' : 'border-slate-700 bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
               >
                 <div className="font-bold">Write-Through</div>
                 <div className="text-xs opacity-70">Updates Cache & DB together.</div>
               </button>
               <button
                onClick={() => setStrategy('back')}
                className={`p-3 rounded-lg border text-left transition-all ${strategy === 'back' ? 'border-yellow-500 bg-yellow-500/10 text-white' : 'border-slate-700 bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
               >
                 <div className="font-bold">Write-Back</div>
                 <div className="text-xs opacity-70">Updates Cache first, DB later.</div>
               </button>
             </div>
           </div>

           <button
            onClick={handleSave}
            disabled={status !== 'idle'}
            className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-2"
           >
             {status === 'idle' ? (
               <>Save Data <Save size={20} /></>
             ) : status === 'writing' ? (
               'Writing...'
             ) : (
               <>Saved! <Check size={20} /></>
             )}
           </button>
        </div>

        {/* Visualization */}
        <div className="md:col-span-2 bg-slate-900 border border-slate-700 rounded-xl p-8 relative min-h-[400px]">
           
           <div className="flex flex-col justify-between h-full relative">
              
              {/* Top Layer: App & Cache */}
              <div className="flex justify-between items-center mb-12">
                 <div className="flex flex-col items-center z-10">
                    <div className="w-16 h-16 bg-slate-800 border-2 border-slate-600 rounded-full flex items-center justify-center">
                      <User className="text-slate-300" />
                    </div>
                    <span className="mt-2 text-slate-400 font-bold">User</span>
                 </div>

                 {/* Arrow App -> Cache */}
                 <div className="flex-1 h-1 bg-slate-800 mx-4 relative overflow-hidden">
                    {(status === 'writing' || (status === 'success' && strategy === 'back')) && (
                      <div className="absolute inset-0 bg-emerald-500 animate-[shimmer_1s_infinite]"></div>
                    )}
                 </div>

                 <div className="flex flex-col items-center z-10">
                    <div className={`w-24 h-24 bg-slate-800 border-2 rounded-xl flex items-center justify-center transition-colors duration-300
                      ${status === 'writing' || status === 'success' ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-600'}
                    `}>
                      <Box className={status !== 'idle' ? 'text-emerald-400' : 'text-slate-500'} size={32} />
                    </div>
                    <span className="mt-2 text-slate-400 font-bold">Cache</span>
                 </div>
              </div>

              {/* Connecting Line Cache -> DB */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-full w-1 bg-slate-800 -z-0">
                 {/* Logic for line animation depends on strategy */}
                 {strategy === 'through' && status === 'writing' && (
                    <div className="w-full h-full bg-emerald-500 animate-pulse"></div>
                 )}
                 {strategy === 'back' && dbSyncStatus !== 'synced' && (
                    <div className="w-full h-full bg-yellow-500/50 flex flex-col items-center justify-center">
                      <div className="animate-bounce text-yellow-500 text-xs font-bold bg-slate-900 px-1 py-0.5 whitespace-nowrap z-20">
                        Async Sync
                      </div>
                    </div>
                 )}
              </div>

              {/* Bottom Layer: DB */}
              <div className="flex justify-end mt-12 pr-[calc(0%+42px)] md:pr-[calc(0%+3rem)]"> {/* Alignment hack */}
                 <div className="flex flex-col items-center z-10">
                    <div className={`w-24 h-24 bg-slate-800 border-2 rounded-xl flex items-center justify-center transition-colors duration-500
                       ${dbSyncStatus === 'syncing' ? 'border-blue-500 animate-pulse' : ''}
                       ${dbSyncStatus === 'synced' && status !== 'idle' ? 'border-blue-500 bg-blue-500/10' : 'border-slate-600'}
                       ${dbSyncStatus === 'pending' ? 'border-yellow-500 border-dashed' : ''}
                    `}>
                      <Database className={dbSyncStatus === 'pending' ? 'text-yellow-500' : 'text-blue-400'} size={32} />
                    </div>
                    <span className="mt-2 text-slate-400 font-bold">Database</span>
                    {dbSyncStatus === 'pending' && <span className="text-yellow-500 text-xs font-bold animate-pulse">Dirty!</span>}
                 </div>
              </div>
           </div>

           {/* Feedback Message */}
           <div className="absolute top-4 right-4">
             {status === 'success' && (
               <div className="px-4 py-2 bg-emerald-500/20 border border-emerald-500 text-emerald-300 rounded-lg text-sm font-bold animate-fade-in flex items-center gap-2">
                 <Check size={16} /> Save Confirmed to User
               </div>
             )}
           </div>

        </div>
      </div>
    </div>
  );
};

export default Tab3WritePattern;