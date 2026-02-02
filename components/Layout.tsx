
import React from 'react';
import { View } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  setView: (view: View) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, setView }) => {
  return (
    <div className="min-h-screen pb-12">
      <header className="sticky top-0 z-50 px-4 py-3">
        <div className="max-w-6xl mx-auto glass rounded-2xl shadow-xl px-6 py-4 flex justify-between items-center border border-white/40">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#DC143C] to-[#990000] rounded-xl flex items-center justify-center shadow-lg transform -rotate-3">
              <span className="text-white text-2xl filter drop-shadow-md">🍎</span>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-[#990000]">OrchardPulse</h1>
            </div>
          </div>
          <nav className="flex gap-2 p-1 bg-white/50 rounded-xl border border-white/20">
            {[
              { id: 'checkin', label: 'Check-in' },
              { id: 'strategy', label: 'Strategy' },
              { id: 'admin', label: 'Insights' }
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => setView(nav.id as View)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 font-bold text-xs uppercase tracking-widest ${
                  currentView === nav.id 
                  ? 'bg-[#990000] text-white shadow-lg' 
                  : 'text-slate-600 hover:bg-[#990000]/10 hover:text-[#990000]'
                }`}
              >
                {nav.label}
              </button>
            ))}
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
};
