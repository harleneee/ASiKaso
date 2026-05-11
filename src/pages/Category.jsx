import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTasksByCategory, categories } from '../data/tasks';
import { ChevronRight } from 'lucide-react';

export default function Category() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const category = categories.find(c => c.id === id);
  const tasks = getTasksByCategory(id);

  if (!category) return <div className="p-8 text-center text-slate-500 font-bold font-['Outfit']">Category not found.</div>;

  return (
    <div className="flex-1 overflow-y-auto px-5 pt-5 pb-8 animate-slide-up font-['Outfit','Inter',sans-serif]">
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight m-0">{category.title}</h1>
        <p className="text-xs text-slate-400 font-medium mt-1 m-0">Select a task you need help with.</p>
      </div>

      <div className="space-y-2.5">
        {tasks.length > 0 ? tasks.map(task => (
          <button 
            key={task.id} 
            onClick={() => navigate(`/task/${task.id}`)}
            className="w-full bg-white border border-slate-100 px-4 py-4 rounded-2xl flex items-center justify-between shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
          >
            <div className="text-left">
              <h4 className="text-sm font-bold text-slate-900 m-0">{task.title}</h4>
              <p className="text-[10px] text-slate-400 font-medium mt-0.5 m-0">
                {task.difficulty} • {task.estimatedTime}
              </p>
            </div>
            <ChevronRight size={20} className="text-teal-500 shrink-0 ml-2" />
          </button>
        )) : (
          <p className="text-center text-slate-400 font-medium pt-6 text-sm">No tasks available in this category yet.</p>
        )}
      </div>
    </div>
  );
}
