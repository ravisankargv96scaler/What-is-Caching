import React, { useState } from 'react';
import { RefreshCw, PlusCircle, Trash2, ArrowRight } from 'lucide-react';

const Tab4Eviction: React.FC = () => {
  const [cache, setCache] = useState<string[]>([]);
  const capacity = 3;

  const handleAccess = (item: string) => {
    setCache((prevCache) => {
      // If item exists, move to end (Most Recently Used)
      if (prevCache.includes(item)) {
        return [...prevCache.filter((i) => i !== item), item];
      }
      
      // If new item
      if (prevCache.length >= capacity) {
        // Remove first (Least Recently Used) and add new to end
        return [...prevCache.slice(1), item];
      } else {
        // Just add to end
        return [...prevCache, item];
      }
    });
  };

  const items = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <RefreshCw className="text-emerald-400" />
          Eviction Policy (LRU)
        </h2>
        <p className="text-slate-300 text-lg max-w-3xl">
          Caches are small. When they fill up, we must decide what to delete. 
          <strong>Least Recently Used (LRU)</strong> removes the item that hasn't been used for the longest time.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        
        {/* Controls */}
        <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl">
           <h3 className="text-slate-400 font-bold mb-4 uppercase text-sm">Access Data</h3>
           <p className="text-slate-500 text-sm mb-6">Clicking an item makes it "Most Recently Used". If the cache is full (3 items), the "Least Recently Used" item is kicked out.</p>
           
           <div className="flex flex-wrap gap-3">
             {items.map((item) => (
               <button
                 key={item}
                 onClick={() => handleAccess(item)}
                 className={`w-12 h-12 rounded-lg font-bold text-xl transition-all active:scale-95
                   ${cache.includes(item) 
                     ? 'bg-emerald-600 text-white shadow-[0_0_10px_rgba(16,185,129,0.5)] border-2 border-emerald-400' 
                     : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}
                 `}
               >
                 {item}
               </button>
             ))}
           </div>
           
           <button 
            onClick={() => setCache([])}
            className="mt-8 text-xs text-red-400 hover:text-red-300 flex items-center gap-1"
           >
             <Trash2 size={12} /> Clear Cache
           </button>
        </div>

        {/* Visualization */}
        <div className="bg-slate-800 border border-slate-700 p-8 rounded-xl min-h-[300px] flex flex-col items-center">
           <h3 className="text-white font-bold mb-2">Cache Memory (Capacity: {capacity})</h3>
           <div className="flex justify-between w-full text-xs text-slate-500 uppercase font-mono mb-6 px-2">
             <span>Least Recent (Die Next)</span>
             <span>Most Recent (Safe)</span>
           </div>

           <div className="flex items-center gap-4 bg-slate-900 p-4 rounded-2xl border-2 border-dashed border-slate-700 w-full justify-end min-h-[100px] relative overflow-hidden">
              
              {cache.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center text-slate-600 italic">
                  Cache is Empty
                </div>
              )}

              {cache.map((item, index) => (
                <div 
                  key={item}
                  className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg animate-[fadeIn_0.3s_ease-out]"
                >
                  {item}
                </div>
              ))}

              {/* Empty Slots */}
              {Array.from({ length: Math.max(0, capacity - cache.length) }).map((_, i) => (
                <div key={`empty-${i}`} className="w-16 h-16 border-2 border-slate-700 border-dashed rounded-xl"></div>
              ))}

           </div>

           <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">
             <div className="w-3 h-3 bg-blue-500 rounded-full"></div> Cached Item
             <div className="w-3 h-3 border border-slate-500 rounded-full ml-4"></div> Empty Slot
           </div>
        </div>

      </div>
    </div>
  );
};

export default Tab4Eviction;