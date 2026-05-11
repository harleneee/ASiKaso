import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Bookmark, Settings } from 'lucide-react';

export default function TopBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/home';

  return (
    <div className="flex items-end justify-between px-12 pb-8 bg-teal-600 text-white shrink-0" style={{ paddingTop: '100px' }}>
      <div className="flex items-center gap-4">
        {!isHome && (
          <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <ArrowLeft size={20} />
          </button>
        )}
        <h2 className="text-2xl font-bold tracking-tight m-0">ASiKaso</h2>
      </div>
      {isHome && (
        <div className="flex gap-3">
          <button onClick={() => navigate('/saved')} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <Bookmark size={18} />
          </button>
          <button onClick={() => navigate('/admin')} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <Settings size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
