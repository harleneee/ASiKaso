import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Splash() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
    const timer = setTimeout(() => navigate('/login'), 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center flex-1 bg-teal-600 text-white px-8 relative overflow-hidden">
      <div className="absolute text-[180px] font-bold text-white/5 select-none -top-6 pointer-events-none">A</div>

      <div className={`flex flex-col items-center transition-all duration-700 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="w-20 h-20 rounded-[1.5rem] bg-white/15 backdrop-blur-sm flex items-center justify-center mb-5 shadow-xl">
          <span className="text-4xl">🤝</span>
        </div>
        <h1 className="text-5xl font-bold tracking-tight mb-2">ASiKaso</h1>
        <p className="text-base text-white/80 text-center leading-relaxed m-0">
          Step-by-step help for<br/>everyday tasks
        </p>
      </div>

      <div className="absolute bottom-12 flex gap-2">
        <span className="w-2 h-2 bg-white/40 rounded-full animate-pulse" style={{animationDelay:'0s'}}></span>
        <span className="w-2 h-2 bg-white/60 rounded-full animate-pulse" style={{animationDelay:'0.2s'}}></span>
        <span className="w-2 h-2 bg-white/80 rounded-full animate-pulse" style={{animationDelay:'0.4s'}}></span>
      </div>
    </div>
  );
}
