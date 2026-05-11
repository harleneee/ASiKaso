import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, ChevronRight, Trash2 } from 'lucide-react';

export default function SavedGuides() {
  const navigate = useNavigate();
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('asikaso_saved') || '[]');
    setSaved(data);
  }, []);

  const handleRemove = (id, e) => {
    e.stopPropagation();
    const newData = saved.filter(s => s.id !== id);
    setSaved(newData);
    localStorage.setItem('asikaso_saved', JSON.stringify(newData));
  };

  return (
    <div className="flex-1 overflow-y-auto px-5 pt-5 pb-8 animate-slide-up font-['Outfit','Inter',sans-serif]">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
          <Bookmark size={20} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight m-0">Saved Guides</h1>
          <p className="text-[10px] text-slate-400 font-medium m-0">Your bookmarked task guides</p>
        </div>
      </div>

      {saved.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-2xl p-6 text-center shadow-sm">
          <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
            <Bookmark size={24} className="text-slate-300" />
          </div>
          <p className="text-sm font-bold text-slate-400 mb-3 m-0">No saved guides yet.</p>
          <button onClick={() => navigate('/home')}
            className="px-6 py-3 bg-teal-600 text-white font-bold rounded-xl text-[10px] uppercase tracking-widest shadow-md shadow-teal-100 active:scale-[0.98] transition-transform">
            Find a Guide
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {saved.map(item => (
            <button key={item.id} onClick={() => navigate(`/task/${item.id}`)}
              className="w-full bg-white border border-slate-100 px-4 py-4 rounded-2xl flex items-center justify-between shadow-sm active:scale-[0.98] transition-transform cursor-pointer">
              <h4 className="text-sm font-bold text-slate-900 text-left m-0">{item.title}</h4>
              <div className="flex items-center gap-2 shrink-0 ml-2">
                <span onClick={(e) => handleRemove(item.id, e)}
                  className="w-7 h-7 rounded-full bg-rose-50 flex items-center justify-center text-rose-400 hover:bg-rose-100">
                  <Trash2 size={14} />
                </span>
                <ChevronRight size={18} className="text-teal-500" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
