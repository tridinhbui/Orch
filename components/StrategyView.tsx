
import React from 'react';
import { OrchardStats, TierLevel } from '../types';

export const StrategyView: React.FC<{ stats: OrchardStats }> = ({ stats }) => {
  const tiers = [
    {
      id: TierLevel.Seed,
      icon: '🌱',
      color: '#DC143C',
      desc: 'Off-grid foot traffic tracking & QR sign-in.',
      features: ['WiFi Connectivity', 'Database setup', 'Automated emails'],
      cost: '$4.5k - $5.5k'
    },
    {
      id: TierLevel.Tree,
      icon: '🌳',
      color: '#990000',
      desc: 'Connectivity + Kiosks to capture more data.',
      features: ['SMS Nudges', 'Deeper Reporting', 'Higher Throughput'],
      cost: '$9.5k - $11.5k'
    },
    {
      id: TierLevel.Forest,
      icon: '🌲🌲',
      color: '#4B0002',
      desc: 'Network benchmarking & impact reporting.',
      features: ['Shared Resources', 'Joint Campaigns', 'Statistical Lessons'],
      cost: '$13.5k - $16.5k'
    }
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-700 max-w-5xl mx-auto">
      <div className="text-center space-y-4">
        <div className="inline-block bg-[#990000] text-white px-6 py-2 rounded-full font-black uppercase text-sm tracking-widest shadow-xl transform -rotate-1">
          F2. EXECUTIVE SUMMARY
        </div>
        <h2 className="text-5xl font-black text-slate-800 tracking-tighter">Connection & <span className="text-[#990000]">Reliability</span></h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/40 p-10 rounded-[3rem] border border-white/60 shadow-inner">
        <section className="space-y-4">
          <h3 className="text-2xl font-black text-[#990000] uppercase tracking-tighter">Problem Statement</h3>
          <p className="text-slate-600 leading-relaxed font-medium">
            The Orchard is a fully volunteer-run space where hundreds of interactions go uncounted. 
            This gap prevents us from sending tailored follow-ups and understanding donor engagement.
          </p>
        </section>
        <section className="space-y-4">
          <h3 className="text-2xl font-black text-[#990000] uppercase tracking-tighter">Our Strategy</h3>
          <p className="text-slate-600 leading-relaxed font-medium">
            A scalable, tiered model. Start with reliable core tracking and add higher-tier features as 
            budget grows, maximizing utility through movement sensors and WiFi.
          </p>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8">
        {tiers.map((tier) => (
          <div 
            key={tier.id} 
            className={`card-3d glass p-8 rounded-[2.5rem] border-2 transition-all duration-500 flex flex-col ${
              stats.currentTier === tier.id 
              ? 'border-[#990000] shadow-2xl scale-105 ring-4 ring-[#990000]/10' 
              : 'border-white/40 opacity-70'
            }`}
          >
            <div className="flex justify-between items-start mb-6">
              <span className="text-5xl drop-shadow-lg">{tier.icon}</span>
              {stats.currentTier === tier.id && (
                <span className="bg-[#990000] text-white px-3 py-1 rounded-full text-[10px] font-black uppercase">Active Tier</span>
              )}
            </div>
            <h4 className="text-xl font-black text-slate-800 mb-2">{tier.id}</h4>
            <p className="text-sm text-slate-500 font-bold mb-6">{tier.desc}</p>
            <ul className="space-y-3 mb-8 flex-grow">
              {tier.features.map(f => (
                <li key={f} className="flex items-center gap-2 text-xs font-black text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#990000]"></span> {f}
                </li>
              ))}
            </ul>
            <div className="pt-6 border-t border-slate-100">
              <p className="text-[10px] uppercase font-black text-slate-400 mb-1">Estimated Cost</p>
              <p className="text-lg font-black text-[#990000]">{tier.cost}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#990000] text-white p-12 rounded-[3rem] shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
        <h3 className="text-3xl font-black mb-8 uppercase tracking-tighter">Why This Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { t: 'Empowers', d: 'Frees volunteers from admin tasks to focus on gardening.' },
            { t: 'Deepens', d: 'Turns every visit into a relationship through follow-up.' },
            { t: 'Embodies', d: 'Solar-powered and replicable ecological resilience.' },
            { t: 'Replicable', d: 'The tracking model can be applied at any nonprofit.' }
          ].map(item => (
            <div key={item.t} className="space-y-2">
              <h4 className="font-black text-lg uppercase tracking-widest text-crimson-100">{item.t}</h4>
              <p className="text-xs font-medium text-white/80 leading-relaxed">{item.d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StrategyView;
