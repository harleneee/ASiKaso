import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Plus, List, Save, Trash2, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';
import { categories, tasksData } from '../data/tasks';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('guides');
  const [editingTask, setEditingTask] = useState(null);
  const [customTasks, setCustomTasks] = useState(() => {
    return JSON.parse(localStorage.getItem('asikaso_custom_tasks') || '[]');
  });

  const allTasks = [...tasksData, ...customTasks];

  const handleSaveTask = (task) => {
    let updatedTasks;
    if (customTasks.find(t => t.id === task.id)) {
      updatedTasks = customTasks.map(t => t.id === task.id ? task : t);
    } else {
      updatedTasks = [...customTasks, task];
    }
    setCustomTasks(updatedTasks);
    localStorage.setItem('asikaso_custom_tasks', JSON.stringify(updatedTasks));
    setEditingTask(null);
    setActiveTab('guides');
  };

  const handleEdit = (task) => {
    setEditingTask({ ...task });
    setActiveTab('edit');
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this task?')) {
      const updated = customTasks.filter(t => t.id !== id);
      setCustomTasks(updated);
      localStorage.setItem('asikaso_custom_tasks', JSON.stringify(updated));
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-50 font-['Outfit','Inter',sans-serif]">
      {/* Admin Header */}
      <div className="bg-white px-6 pt-16 pb-6 border-b border-slate-100 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-lg shadow-teal-100">
              <Settings size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight m-0">Task Editor</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider m-0">CMS Dashboard</p>
            </div>
          </div>
          <button onClick={() => navigate('/home')} className="px-4 py-2 bg-slate-100 text-slate-500 font-bold rounded-xl text-[10px] uppercase tracking-widest active:scale-95 transition-transform">
            Exit
          </button>
        </div>
      </div>

      {/* Tabs */}
      {activeTab !== 'edit' && (
        <div className="px-6 py-4 flex gap-2 shrink-0">
          <button onClick={() => setActiveTab('guides')}
            className={`flex-1 py-3 font-bold rounded-2xl text-[10px] uppercase tracking-widest transition-all ${
              activeTab === 'guides' ? 'bg-teal-600 text-white shadow-xl shadow-teal-100' : 'bg-white text-slate-400 border border-slate-100'
            }`}>
            <List size={14} className="inline mr-2 -mt-0.5" /> All Guides
          </button>
          <button onClick={() => {
            setEditingTask({
              id: 'custom-' + Date.now(),
              categoryId: '',
              title: '',
              difficulty: 'Easy',
              estimatedTime: '10 mins',
              materials: [],
              unsafeTriggers: [],
              steps: { 'step-1': { instruction: '', taglish: '', nextStep: null } }
            });
            setActiveTab('edit');
          }}
            className={`flex-1 py-3 font-bold rounded-2xl text-[10px] uppercase tracking-widest transition-all ${
              activeTab === 'add' ? 'bg-teal-600 text-white shadow-xl shadow-teal-100' : 'bg-white text-slate-400 border border-slate-100'
            }`}>
            <Plus size={14} className="inline mr-2 -mt-0.5" /> Create New
          </button>
        </div>
      )}

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-6 pb-10">
        {activeTab === 'guides' && (
          <div className="space-y-3">
            {allTasks.map(task => (
              <div key={task.id} className="bg-white border border-slate-100 p-4 rounded-3xl flex items-center justify-between shadow-sm group animate-fade-in">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-2xl">
                    {task.categoryId === 'drains' ? '🚿' : task.categoryId === 'laundry' ? '👕' : '✨'}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 m-0">{task.title}</h4>
                    <div className="flex gap-2 mt-1">
                      <span className="text-[9px] font-bold text-teal-600 uppercase bg-teal-50 px-2 py-0.5 rounded-full">
                        {categories.find(c => c.id === task.categoryId)?.title || 'Custom'}
                      </span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase">
                        {task.difficulty} • {task.estimatedTime}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => handleEdit(task)} className="p-2.5 bg-teal-50 text-teal-600 rounded-xl hover:bg-teal-600 hover:text-white transition-colors">
                    <Save size={16} />
                  </button>
                  {task.id.startsWith('custom-') && (
                    <button onClick={() => handleDelete(task.id)} className="p-2.5 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-600 hover:text-white transition-colors">
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'edit' && editingTask && (
          <TaskBuilder 
            task={editingTask} 
            onSave={handleSaveTask} 
            onCancel={() => { setEditingTask(null); setActiveTab('guides'); }} 
          />
        )}
      </div>
    </div>
  );
}

function TaskBuilder({ task: initialTask, onSave, onCancel }) {
  const [task, setTask] = useState(initialTask);
  const [currentStepId, setCurrentStepId] = useState('step-1');

  const addStep = () => {
    const newStepId = `step-${Object.keys(task.steps).length + 1}`;
    setTask({
      ...task,
      steps: {
        ...task.steps,
        [newStepId]: { instruction: '', taglish: '', nextStep: null }
      }
    });
    setCurrentStepId(newStepId);
  };

  const updateStep = (id, field, value) => {
    setTask({
      ...task,
      steps: {
        ...task.steps,
        [id]: { ...task.steps[id], [field]: value }
      }
    });
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Basic Info */}
      <div className="bg-white border border-slate-100 p-6 rounded-[2.5rem] shadow-sm space-y-4">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest m-0">Basic Information</p>
        <input 
          type="text" 
          value={task.title}
          onChange={(e) => setTask({...task, title: e.target.value})}
          placeholder="Task Title (e.g., How to fix a leaky tap)"
          className="w-full px-5 py-4 border border-slate-100 rounded-2xl text-base bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-400 font-bold" 
        />
        <div className="grid grid-cols-2 gap-4">
          <select 
            value={task.categoryId}
            onChange={(e) => setTask({...task, categoryId: e.target.value})}
            className="px-5 py-4 border border-slate-100 rounded-2xl text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-400 font-medium text-slate-600">
            <option value="">Category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
          <select 
            value={task.difficulty}
            onChange={(e) => setTask({...task, difficulty: e.target.value})}
            className="px-5 py-4 border border-slate-100 rounded-2xl text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-400 font-medium text-slate-600">
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
      </div>

      {/* Step Editor */}
      <div className="bg-white border border-slate-100 p-6 rounded-[2.5rem] shadow-sm space-y-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest m-0">Workflow Steps</p>
          <button onClick={addStep} className="text-[10px] font-bold text-teal-600 uppercase flex items-center gap-1">
            <Plus size={14} /> Add Step
          </button>
        </div>

        {/* Step Selector */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {Object.keys(task.steps).map((id, index) => (
            <button 
              key={id}
              onClick={() => setCurrentStepId(id)}
              className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase whitespace-nowrap transition-all ${
                currentStepId === id ? 'bg-teal-600 text-white shadow-lg shadow-teal-100' : 'bg-slate-50 text-slate-400'
              }`}>
              Step {index + 1}
            </button>
          ))}
        </div>

        {/* Current Step Editor */}
        <div className="space-y-4 pt-2">
          <div className="space-y-2">
            <label className="text-[9px] font-bold text-slate-400 uppercase ml-2">English Instruction</label>
            <textarea 
              value={task.steps[currentStepId].instruction}
              onChange={(e) => updateStep(currentStepId, 'instruction', e.target.value)}
              placeholder="What should the user do?"
              className="w-full px-5 py-4 border border-slate-100 rounded-2xl text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-400 min-h-[100px] resize-none font-medium" />
          </div>
          <div className="space-y-2">
            <label className="text-[9px] font-bold text-teal-600 uppercase ml-2">Taglish Explanation</label>
            <textarea 
              value={task.steps[currentStepId].taglish}
              onChange={(e) => updateStep(currentStepId, 'taglish', e.target.value)}
              placeholder="Paano ito ipapaliwanag sa Taglish?"
              className="w-full px-5 py-4 border border-teal-50 rounded-2xl text-sm bg-teal-50/30 focus:outline-none focus:ring-2 focus:ring-teal-400 min-h-[100px] resize-none font-medium text-teal-900" />
          </div>
        </div>
      </div>

      {/* Danger Zone / Materials Placeholder */}
      <div className="bg-rose-50 border border-rose-100 p-6 rounded-[2rem] flex items-center gap-4">
        <AlertCircle size={24} className="text-rose-500 shrink-0" />
        <p className="text-[10px] text-rose-700 font-bold uppercase leading-tight m-0">
          Always include safety warnings for critical steps like unplugging appliances.
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4">
        <button onClick={onCancel} className="flex-1 py-4 bg-slate-100 text-slate-500 font-bold rounded-2xl text-xs uppercase tracking-widest active:scale-95 transition-transform">
          Discard
        </button>
        <button onClick={() => onSave(task)} className="flex-2 py-4 bg-teal-600 text-white font-bold rounded-2xl text-xs uppercase tracking-widest shadow-xl shadow-teal-100 active:scale-95 transition-transform">
          Save Guide
        </button>
      </div>
    </div>
  );
}
