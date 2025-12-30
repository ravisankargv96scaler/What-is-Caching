import React, { useState } from 'react';
import { Laptop, Globe, Server, Database, Layers } from 'lucide-react';

const Tab5Layers: React.FC = () => {
  const [hoveredLayer, setHoveredLayer] = useState<number | null>(null);

  const layers = [
    {
      id: 1,
      title: "Client / Browser",
      icon: <Laptop size={24} />,
      desc: "Browser caches images, CSS, and API responses (HTTP caching).",
      examples: ["Chrome Cache", "Local Storage", "Cookies"]
    },
    {
      id: 2,
      title: "CDN (Content Delivery Network)",
      icon: <Globe size={24} />,
      desc: "Geographically distributed servers cache static assets close to the user.",
      examples: ["Cloudflare", "AWS CloudFront", "Akamai"]
    },
    {
      id: 3,
      title: "Load Balancer / Gateway",
      icon: <Server size={24} />,
      desc: "Caches SSL sessions and sometimes full API responses.",
      examples: ["Nginx", "AWS ELB"]
    },
    {
      id: 4,
      title: "Distributed Cache",
      icon: <Layers size={24} />,
      desc: "In-memory key-value store shared by all web servers. The main app cache.",
      examples: ["Redis", "Memcached"]
    },
    {
      id: 5,
      title: "Database Cache",
      icon: <Database size={24} />,
      desc: "The DB engine itself caches frequent queries in its own memory buffer.",
      examples: ["MySQL Query Cache", "Postgres Shared Buffers"]
    }
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <Layers className="text-emerald-400" />
          Caching Layers
        </h2>
        <p className="text-slate-300 text-lg max-w-3xl">
          Caching doesn't just happen in one place. It happens at every hop of the request journey. 
          Hover over the layers to see what they store.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 mt-12">
        
        {/* Diagram Stack */}
        <div className="flex-1 space-y-4">
           {layers.map((layer, index) => (
             <div 
               key={layer.id}
               onMouseEnter={() => setHoveredLayer(index)}
               onMouseLeave={() => setHoveredLayer(null)}
               className={`
                 relative p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer flex items-center gap-4
                 ${hoveredLayer === index 
                    ? 'bg-emerald-500/10 border-emerald-500 translate-x-4 shadow-[0_0_15px_rgba(16,185,129,0.3)]' 
                    : 'bg-slate-800 border-slate-700 hover:bg-slate-750'}
               `}
             >
               <div className={`p-2 rounded-lg ${hoveredLayer === index ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-300'}`}>
                 {layer.icon}
               </div>
               <div>
                 <h3 className={`font-bold ${hoveredLayer === index ? 'text-white' : 'text-slate-300'}`}>{layer.title}</h3>
               </div>
               
               {/* Connecting Line (except last) */}
               {index < layers.length - 1 && (
                 <div className="absolute left-8 -bottom-6 w-0.5 h-4 bg-slate-600 z-0"></div>
               )}
             </div>
           ))}
        </div>

        {/* Info Panel */}
        <div className="flex-1">
          <div className="sticky top-8 bg-slate-900 border border-slate-700 p-8 rounded-xl h-full min-h-[300px] flex flex-col justify-center">
            {hoveredLayer !== null ? (
              <div className="animate-fade-in space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-emerald-500 rounded-xl text-white">
                    {layers[hoveredLayer].icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{layers[hoveredLayer].title}</h3>
                </div>
                
                <p className="text-lg text-slate-300 leading-relaxed">
                  {layers[hoveredLayer].desc}
                </p>

                <div className="mt-6">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Common Technologies</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {layers[hoveredLayer].examples.map(ex => (
                      <span key={ex} className="px-3 py-1 bg-slate-800 text-emerald-400 text-sm rounded-full border border-slate-700">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-slate-500">
                <Layers size={48} className="mx-auto mb-4 opacity-20" />
                <p>Hover over a layer on the left to reveal details.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Tab5Layers;