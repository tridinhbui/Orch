
import React, { useState } from 'react';
import { Role, OrchardStats, TierLevel } from '../types';

interface CheckInViewProps {
  onSubmit: (data: { name: string; email: string; role: Role }) => void;
  stats: OrchardStats;
}

const CheckInView: React.FC<CheckInViewProps> = ({ onSubmit, stats }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: Role.Visitor
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setIsFormOpen(false);
    setFormData({ name: '', email: '', role: Role.Visitor });
  };

  return (
    <div className="flex flex-col items-center text-center space-y-16 py-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 -left-20 w-64 h-64 bg-[#DC143C]/5 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-[#990000]/5 blur-3xl rounded-full"></div>

      <div className="space-y-6 max-w-3xl relative z-10">
        <div className="flex flex-col items-center gap-2 mb-4">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#990000]/10 text-[#990000] font-black text-xs uppercase tracking-widest">
            Community Status: {stats.currentTier}
          </div>
          {stats.pointsToNextTier > 0 && (
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              {stats.pointsToNextTier} points until Tier Upgrade
            </div>
          )}
        </div>
        <h2 className="text-6xl md:text-8xl font-black text-slate-800 leading-[0.9] tracking-tighter">
          Bloom <br/><span className="text-[#990000]">Together.</span>
        </h2>
        <p className="text-xl text-slate-500 max-w-xl mx-auto font-medium">
          Our orchard tracking system turns anonymous footprints into community growth.
        </p>
      </div>

      {!isFormOpen ? (
        <div className="relative group animate-float">
          <div className="absolute inset-0 bg-gradient-to-r from-[#DC143C] to-[#990000] rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
          <button
            onClick={() => setIsFormOpen(true)}
            className="relative inline-flex items-center justify-center px-12 py-8 font-black text-white transition-all duration-300 bg-gradient-to-br from-[#DC143C] to-[#990000] rounded-3xl shadow-2xl hover:scale-105 active:scale-95 border-b-8 border-black/20"
          >
            <span className="text-3xl mr-4 filter drop-shadow">📡</span>
            <span className="text-2xl uppercase tracking-tighter">Identify Connection</span>
          </button>
        </div>
      ) : (
        <div className="w-full max-w-lg glass p-10 rounded-[3rem] shadow-2xl border border-white/50 animate-in fade-in zoom-in duration-300 relative">
          <h3 className="text-3xl font-black mb-8 text-slate-800 tracking-tight uppercase">Registry Details</h3>
          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Alias / Name</label>
              <input
                type="text"
                required
                className="w-full px-5 py-4 rounded-2xl bg-white/60 border border-slate-200 focus:ring-4 focus:ring-[#990000]/10 focus:border-[#990000] outline-none transition-all font-bold"
                placeholder="Ex: Johnny A."
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Engagement Role</label>
              <select
                className="w-full px-5 py-4 rounded-2xl bg-white/60 border border-slate-200 focus:ring-4 focus:ring-[#990000]/10 focus:border-[#990000] outline-none transition-all font-bold text-slate-700 cursor-pointer"
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value as Role})}
              >
                <option value={Role.Visitor}>Regular Visitor</option>
                <option value={Role.Volunteer}>Volunteer (Boost Tier)</option>
                <option value={Role.Donor}>Project Donor</option>
              </select>
            </div>
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="flex-1 py-4 px-6 rounded-2xl font-black text-slate-500 bg-slate-100 hover:bg-slate-200 transition-colors uppercase"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-[2] py-4 px-6 rounded-2xl font-black text-white bg-gradient-to-r from-[#DC143C] to-[#990000] shadow-lg shadow-crimson-900/30 uppercase tracking-tighter border-b-4 border-black/10"
              >
                Log Interaction
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full pt-16">
        {[
          { label: 'Visits Logged', value: stats.totalVisits, icon: '👣' },
          { label: 'Check-ins', value: stats.totalCheckIns, icon: '📊' },
          { label: 'Volunteers', value: stats.volunteerCount, icon: '👩‍🌾' },
          { label: 'Community Pts', value: stats.totalPoints, icon: '⭐' },
        ].map((stat, i) => (
          <div key={i} className="card-3d glass p-8 rounded-[2rem] text-left border border-white/60 shadow-lg relative group overflow-hidden">
            <div className="absolute -right-4 -bottom-4 text-6xl opacity-5 transform group-hover:scale-110 transition-transform">{stat.icon}</div>
            <p className="text-[#990000] text-[10px] font-black uppercase tracking-widest mb-2">{stat.label}</p>
            <p className="text-4xl font-black text-slate-800 tracking-tighter">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CheckInView;
