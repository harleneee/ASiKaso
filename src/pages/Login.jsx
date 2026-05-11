import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState('English');

  const handleGuest = () => {
    localStorage.setItem('asikaso_user', 'guest');
    navigate('/home');
  };

  return (
    <div className="flex flex-col flex-1 overflow-y-auto bg-teal-600 font-['Outfit','Inter',sans-serif]">
      {/* Teal top area */}
      <div className="px-7 pt-16 pb-8 text-white relative shrink-0">
        <div className="absolute text-[140px] font-bold text-white/5 select-none top-6 -right-2 pointer-events-none">A</div>
        <div className="relative z-10">
          <div className="w-14 h-14 rounded-[1rem] bg-white/15 backdrop-blur-sm flex items-center justify-center mb-3">
            <span className="text-2xl">🤝</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-1">ASiKaso</h1>
          <p className="text-white/70 text-sm m-0">Step-by-step help for everyday tasks</p>
        </div>
      </div>

      {/* White card area */}
      <div className="flex-1 bg-white rounded-t-[2.5rem] px-7 pt-8 pb-6 flex flex-col">
        <div className="space-y-3 flex-1">
          <input 
            type="text" 
            placeholder="Email or Username"
            className="w-full px-5 py-4 border border-slate-200 rounded-2xl text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent font-['Inter']"
          />
          <input 
            type="password" 
            placeholder="Password"
            className="w-full px-5 py-4 border border-slate-200 rounded-2xl text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent font-['Inter']"
          />
          <button className="w-full py-4 bg-teal-600 text-white font-bold rounded-2xl text-xs uppercase tracking-widest shadow-lg shadow-teal-100 active:scale-[0.98] transition-transform">
            Login
          </button>

          <div className="flex items-center gap-4 py-1">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">or</span>
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>

          <button 
            onClick={handleGuest}
            className="w-full py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl text-xs uppercase tracking-widest active:scale-[0.98] transition-transform"
          >
            Continue as Guest
          </button>
        </div>

        <div className="mt-auto pt-4 text-center space-y-2">
          <div className="flex items-center justify-center gap-2">
            <Globe size={14} className="text-slate-400" />
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-transparent text-xs font-medium text-slate-600 focus:outline-none"
            >
              <option>English</option>
              <option>Filipino</option>
              <option>Taglish</option>
            </select>
          </div>
          <p className="text-[10px] text-slate-400 m-0">
            Don't have an account? <button className="text-teal-600 font-bold">Register</button>
          </p>
        </div>
      </div>
    </div>
  );
}
