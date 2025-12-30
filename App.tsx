import React, { useState } from 'react';
import { Zap, BookOpen, Layers, RefreshCw, Database, Award } from 'lucide-react';
import Tab1Concept from './components/tabs/Tab1Concept';
import Tab2ReadPattern from './components/tabs/Tab2ReadPattern';
import Tab3WritePattern from './components/tabs/Tab3WritePattern';
import Tab4Eviction from './components/tabs/Tab4Eviction';
import Tab5Layers from './components/tabs/Tab5Layers';
import Tab6Quiz from './components/tabs/Tab6Quiz';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { id: 0, title: "The Concept", icon: <Zap size={20} />, component: <Tab1Concept /> },
    { id: 1, title: "Read Patterns", icon: <BookOpen size={20} />, component: <Tab2ReadPattern /> },
    { id: 2, title: "Write Patterns", icon: <Database size={20} />, component: <Tab3WritePattern /> },
    { id: 3, title: "Eviction (LRU)", icon: <RefreshCw size={20} />, component: <Tab4Eviction /> },
    { id: 4, title: "Layers", icon: <Layers size={20} />, component: <Tab5Layers /> },
    { id: 5, title: "Quiz", icon: <Award size={20} />, component: <Tab6Quiz /> },
  ];

  return (
    <div className="min-h-screen flex flex-col max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <header className="mb-8 text-center sm:text-left">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-2">
          CacheMaster
        </h1>
        <p className="text-slate-400 text-lg">
          Interactive visualization of System Design Caching concepts.
        </p>
      </header>

      {/* Navigation */}
      <nav className="flex flex-wrap gap-2 mb-8 justify-center sm:justify-start">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all duration-200
              ${activeTab === tab.id 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]' 
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white border border-transparent'}
            `}
          >
            {tab.icon}
            <span>{tab.title}</span>
          </button>
        ))}
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 shadow-xl min-h-[500px]">
           {tabs[activeTab].component}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} CacheMaster. Built for System Design Education.</p>
      </footer>
    </div>
  );
};

export default App;