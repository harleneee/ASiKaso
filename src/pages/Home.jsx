import React from 'react';
import { useNavigate } from 'react-router-dom';
import { categories } from '../data/tasks';
import { Search, ChevronRight, Shirt, Sparkles, Droplets, Zap, Smartphone, Bookmark } from 'lucide-react';

const iconMap = {
  'Shirt': Shirt,
  'Sparkles': Sparkles,
  'Droplets': Droplets,
  'Zap': Zap,
  'Smartphone': Smartphone,
};

const categoryColors = {
  'laundry':    { bg: 'bg-blue-50',   icon: 'text-blue-500' },
  'cleaning':   { bg: 'bg-amber-50',  icon: 'text-amber-500' },
  'drains':     { bg: 'bg-cyan-50',   icon: 'text-cyan-600' },
  'appliances': { bg: 'bg-orange-50', icon: 'text-orange-500' },
  'digital':    { bg: 'bg-violet-50', icon: 'text-violet-500' },
};

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 overflow-y-auto px-5 pt-5 pb-8 animate-slide-up font-['Outfit','Inter',sans-serif]">
      {/* Search Bar */}
      <div className="relative mb-4">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input 
          type="text" 
          placeholder="What do you need help with?" 
          className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent shadow-sm"
        />
      </div>

      {/* Safety Reminder */}
      <div className="bg-amber-50 border border-amber-100 px-4 py-3 rounded-2xl flex items-center gap-3 mb-5">
        <span className="text-amber-500 text-lg shrink-0">⚠️</span>
        <p className="text-[10px] text-amber-800 font-bold leading-snug m-0">ASiKaso helps with simple, low-risk tasks only. Always prioritize your safety.</p>
      </div>

      {/* Categories */}
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Categories</p>
      <div className="grid grid-cols-3 gap-2.5 mb-6">
        {categories.map((cat) => {
          const IconComp = iconMap[cat.icon];
          const colors = categoryColors[cat.id] || { bg: 'bg-slate-50', icon: 'text-slate-500' };
          return (
            <button 
              key={cat.id} 
              onClick={() => navigate(`/category/${cat.id}`)}
              className={`flex flex-col items-center p-4 ${colors.bg} border border-slate-100 rounded-[1.5rem] active:scale-[0.96] transition-transform cursor-pointer`}
            >
              <div className={`w-10 h-10 rounded-full bg-white/80 flex items-center justify-center mb-2 ${colors.icon} shadow-sm`}>
                {IconComp && <IconComp size={20} />}
              </div>
              <span className="text-[10px] font-bold text-slate-600 leading-tight text-center">{cat.title}</span>
            </button>
          );
        })}
        {/* Saved Guides */}
        <button 
          onClick={() => navigate('/saved')}
          className="flex flex-col items-center p-4 bg-teal-50 border border-teal-100 rounded-[1.5rem] active:scale-[0.96] transition-transform cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center mb-2 text-teal-600 shadow-sm">
            <Bookmark size={20} />
          </div>
          <span className="text-[10px] font-bold text-slate-600 leading-tight text-center">Saved Guides</span>
        </button>
      </div>

      {/* Recent Tasks */}
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Recent</p>
      <button 
        onClick={() => navigate('/task/sink-clogged')}
        className="w-full bg-white border border-slate-100 px-4 py-4 rounded-2xl flex items-center justify-between shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
      >
        <div className="text-left">
          <h4 className="text-sm font-bold text-slate-900 m-0">How to unclog a slow-draining sink safely</h4>
          <p className="text-[10px] text-slate-400 font-medium mt-0.5 m-0">Drain Problems • 15 mins</p>
        </div>
        <ChevronRight size={18} className="text-teal-500 shrink-0 ml-2" />
      </button>
    </div>
  );
}
