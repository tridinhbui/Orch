
import React, { useState, useEffect } from 'react';
import { OrchardStats, Visit, CheckIn } from '../types';
import { getVisits, getCheckIns } from '../storage';
import { getAIInsights } from '../geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface AdminDashboardProps {
  stats: OrchardStats;
  onReset: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ stats, onReset }) => {
  const [recentVisits, setRecentVisits] = useState<Visit[]>([]);
  const [recentCheckIns, setRecentCheckIns] = useState<CheckIn[]>([]);
  const [aiSummary, setAiSummary] = useState<string>("Tuning into the orchard's aura...");
  const [isLoadingAI, setIsLoadingAI] = useState(true);

  useEffect(() => {
    setRecentVisits(getVisits().reverse().slice(0, 10));
    setRecentCheckIns(getCheckIns().reverse().slice(0, 10));
    
    const fetchAI = async () => {
      setIsLoadingAI(true);
      const summary = await getAIInsights(stats);
      setAiSummary(summary);
      setIsLoadingAI(false);
    };
    fetchAI();
  }, [stats]);

  const chartData = [
    { name: 'Visits', value: stats.totalVisits },
    { name: 'Checks', value: stats.totalCheckIns },
    { name: 'Volunteers', value: stats.volunteerCount },
    { name: 'Donors', value: stats.donorCount },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-5xl font-black text-slate-800 tracking-tighter">Executive <span className="text-[#990000]">Pulse</span></h2>
          <p className="text-slate-500 font-medium">Strategic engagement analytics for orchard curators</p>
        </div>
        <button 
          onClick={() => { if(confirm("This will clear all prototype data. Proceed?")) onReset(); }}
          className="px-6 py-2.5 text-xs font-black text-[#990000] hover:bg-[#990000] hover:text-white border-2 border-[#990000]/20 rounded-xl transition-all uppercase tracking-widest"
        >
          Factory Reset
        </button>
      </div>

      {/* AI Insight Card - Premium 3D look */}
      <div className="relative group overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#990000] to-[#DC143C] opacity-5 rounded-[2.5rem]"></div>
        <div className="relative glass p-10 rounded-[2.5rem] border border-white/60 shadow-xl overflow-hidden">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#990000]/5 rounded-full blur-3xl"></div>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-[#990000] rounded-2xl flex items-center justify-center shadow-lg transform rotate-6">
              <span className="text-white text-2xl">🪄</span>
            </div>
            <h3 className="text-xl font-black text-slate-800 tracking-tight uppercase tracking-widest text-sm">Strategic Oracle</h3>
          </div>
          <div className={`relative ${isLoadingAI ? 'animate-pulse' : ''}`}>
             <p className="text-2xl font-medium text-slate-700 leading-relaxed italic pr-12">
               {isLoadingAI ? 'Processing data streams...' : `"${aiSummary}"`}
             </p>
             {!isLoadingAI && <div className="absolute bottom-0 right-0 text-6xl opacity-10 font-black text-[#990000]">”</div>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Card */}
        <div className="lg:col-span-2 glass p-10 rounded-[2.5rem] shadow-xl border border-white/50 h-[450px]">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">Engagement Velocity</h3>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#990000]"></div>
              <div className="w-3 h-3 rounded-full bg-slate-200"></div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.5} />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#64748b', fontSize: 12, fontWeight: 800}}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#64748b', fontSize: 10}}
              />
              <Tooltip 
                cursor={{fill: '#99000008'}}
                contentStyle={{ 
                  borderRadius: '20px', 
                  border: 'none', 
                  boxShadow: '0 20px 25px -5px rgb(153 0 0 / 0.1)',
                  padding: '12px 16px',
                  fontWeight: '800'
                }}
              />
              <Bar dataKey="value" radius={[12, 12, 0, 0]} barSize={50}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#990000' : '#DC143C'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Stats Summary Column */}
        <div className="space-y-6">
          <div className="bg-[#990000] text-white p-10 rounded-[2.5rem] shadow-2xl shadow-crimson-900/40 border-b-8 border-black/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            <h3 className="text-crimson-100 font-black uppercase text-xs tracking-widest mb-4">Orchard Points</h3>
            <p className="text-7xl font-black tracking-tighter">
              {stats.totalPoints}
            </p>
            <div className="mt-8 pt-6 border-t border-white/20 flex flex-col gap-2">
              <div className="flex justify-between text-xs font-black uppercase">
                <span>Milestone Goal</span>
                <span>{Math.round((stats.totalPoints / 500) * 100)}%</span>
              </div>
              <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white rounded-full shadow-lg transition-all duration-1000" 
                  style={{width: `${Math.min(100, (stats.totalPoints / 500) * 100)}%`}}
                ></div>
              </div>
            </div>
          </div>

          <div className="glass p-10 rounded-[2.5rem] shadow-lg border border-white/60">
            <h3 className="text-slate-400 font-black uppercase text-[10px] tracking-[0.2em] mb-4">Loyalty Factor</h3>
            <div className="flex items-baseline gap-2">
              <p className="text-5xl font-black text-[#990000] tracking-tighter">{stats.conversionRate.toFixed(1)}%</p>
              <span className="text-slate-400 font-bold text-sm">active</span>
            </div>
            <p className="text-xs text-slate-500 mt-4 leading-relaxed font-medium">Conversion from anonymous visits to identifiable check-ins.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Recent Activity Table */}
        <div className="glass rounded-[2.5rem] shadow-xl border border-white/50 overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-white/30">
            <h3 className="font-black text-xl tracking-tight text-slate-800">Check-in Registry</h3>
            <div className="flex gap-1">
              {[1,2,3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#990000]"></div>)}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[#990000] text-[10px] font-black uppercase tracking-widest">
                  <th className="px-8 py-5">Individual</th>
                  <th className="px-8 py-5">Designation</th>
                  <th className="px-8 py-5">Registry Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentCheckIns.length === 0 ? (
                  <tr><td colSpan={3} className="px-8 py-16 text-center text-slate-400 font-bold italic">The list is quiet... for now.</td></tr>
                ) : (
                  recentCheckIns.map(ci => (
                    <tr key={ci.id} className="hover:bg-white/50 transition-all group">
                      <td className="px-8 py-6">
                        <div className="font-black text-slate-800 text-base">{ci.name || 'Anonymous Soul'}</div>
                        <div className="text-xs text-slate-400 font-bold">{ci.email || 'N/A'}</div>
                      </td>
                      <td className="px-8 py-6">
                        <span className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-wider ${
                          ci.role === 'Volunteer' ? 'bg-[#990000] text-white' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {ci.role}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-xs font-black text-slate-400 group-hover:text-[#990000] transition-colors">
                        {new Date(ci.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Foot Traffic Log */}
        <div className="glass rounded-[2.5rem] shadow-xl border border-white/50 overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-white/30">
            <h3 className="font-black text-xl tracking-tight text-slate-800">Traffic Stream</h3>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Live Sensors</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[#990000] text-[10px] font-black uppercase tracking-widest">
                  <th className="px-8 py-5">Sequence ID</th>
                  <th className="px-8 py-5 text-right">Observation Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentVisits.map(v => (
                  <tr key={v.id} className="hover:bg-white/50">
                    <td className="px-8 py-6 font-mono text-[10px] text-slate-400 font-bold">
                      {v.id.toUpperCase().replace('V-', '')}
                    </td>
                    <td className="px-8 py-6 text-right text-sm font-black text-slate-600">
                      {new Date(v.timestamp).toLocaleTimeString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
