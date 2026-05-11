import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTaskById } from '../data/tasks';
import { X, MessageCircle, AlertTriangle, CheckCircle } from 'lucide-react';
import AIChatPanel from '../components/AIChatPanel';

const categoryEmoji = {
  drains: '🚿', laundry: '👕', cleaning: '🧹', appliances: '🔌', digital: '📱',
};

export default function TaskWorkflow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = getTaskById(id);

  const [workflowState, setWorkflowState] = useState('materials');
  const [currentStepId, setCurrentStepId] = useState(null);
  const [showAiPanel, setShowAiPanel] = useState(false);
  const [lang, setLang] = useState('en');

  if (!task) return <div className="flex-1 flex items-center justify-center text-slate-500 font-bold font-['Outfit']">Task not found.</div>;

  const allStepKeys = Object.keys(task.steps).filter(k => task.steps[k].type !== 'decision');
  const currentStepIndex = currentStepId ? allStepKeys.indexOf(currentStepId) : -1;
  const totalSteps = allStepKeys.length;

  const handleStart = () => {
    if (task.decisionTree) setWorkflowState('decision');
    else {
      setCurrentStepId(allStepKeys[0]);
      setWorkflowState('step');
    }
  };

  const handleDecision = (nextStep) => {
    setCurrentStepId(nextStep);
    setWorkflowState('step');
  };

  const handleNextStep = (nextStepId) => {
    if (!nextStepId) setWorkflowState('completed');
    else setCurrentStepId(nextStepId);
  };

  const handleSave = () => {
    const saved = JSON.parse(localStorage.getItem('asikaso_saved') || '[]');
    if (!saved.find(s => s.id === task.id)) {
      saved.push({ id: task.id, title: task.title });
      localStorage.setItem('asikaso_saved', JSON.stringify(saved));
    }
    navigate('/saved');
  };

  const emoji = categoryEmoji[task.categoryId] || '✨';

  /* ===== Shared Screen Layout ===== */
  const Screen = ({ children, subtitle, title, customHeader }) => (
    <div className="flex flex-col flex-1 overflow-hidden bg-teal-600 font-['Outfit','Inter',sans-serif] relative">
      {/* Header Area */}
      <div className="px-12 pb-8 text-white shrink-0 relative" style={{ paddingTop: '100px' }}>
        <div className="absolute text-[100px] font-bold text-white/5 select-none top-4 right-0 pointer-events-none">A</div>
        {customHeader ? customHeader : (
          <div className="flex items-start gap-4 relative z-10">
            <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm shrink-0">
              <X size={20} />
            </button>
            <div className="flex-1 min-w-0 pt-0.5">
              <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest mb-1 m-0">{subtitle}</p>
              <h3 className="text-lg font-bold tracking-tight leading-tight m-0 break-words">{title}</h3>
            </div>
          </div>
        )}
      </div>

      {/* White content container */}
      <div className="flex-1 bg-white rounded-t-[2.5rem] px-8 pt-10 pb-6 flex flex-col overflow-y-auto">
        {children}
      </div>
    </div>
  );

  /* ===== STEP VIEW ===== */
  if (workflowState === 'step' && currentStepId) {
    const step = task.steps[currentStepId];

    if (step.type === 'decision') {
      return (
        <Screen subtitle="Quick Question" title="Next path...">
          <div className="flex-1 flex flex-col justify-center space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 leading-tight m-0">{step.question}</h3>
            <div className="space-y-3">
              {step.options.map((opt, i) => (
                <button key={i} onClick={() => handleNextStep(opt.nextStep)}
                  className="w-full p-5 bg-slate-50 border border-slate-200 text-left font-bold text-slate-700 rounded-2xl active:scale-[0.98] transition-all text-base shadow-sm">
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </Screen>
      );
    }

    const hasWarning = step.instruction.includes('CRITICAL') || step.instruction.includes('WARNING');
    const displayText = lang === 'tl' && step.taglish ? step.taglish : step.instruction;

    return (
      <Screen customHeader={
        <div className="flex items-end justify-between w-full relative z-10 px-4">
          <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <X size={20} />
          </button>
          <div className="text-center pb-1">
            <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest m-0">
              {currentStepIndex >= 0 ? `Stage ${currentStepIndex + 1} of ${totalSteps}` : 'Progress'}
            </p>
          </div>
          <div className="flex gap-1.5 pb-1">
            <button onClick={() => setLang('en')} className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase transition-colors ${lang === 'en' ? 'bg-white text-teal-700' : 'bg-white/20 text-white'}`}>EN</button>
            <button onClick={() => setLang('tl')} className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase transition-colors ${lang === 'tl' ? 'bg-white text-teal-700' : 'bg-white/20 text-white'}`}>TL</button>
          </div>
        </div>
      }>
        <div className="flex-1 space-y-8">
          <div className="w-full h-48 bg-slate-50 rounded-[2.5rem] flex items-center justify-center border border-slate-100 shadow-inner">
            <span className="text-7xl">{emoji}</span>
          </div>
          <div className="space-y-4">
            <p className="text-2xl font-bold text-slate-900 leading-snug m-0">{displayText}</p>
            {hasWarning && (
              <div className="bg-rose-50 border border-rose-100 px-4 py-3 rounded-2xl flex gap-3 items-center">
                <span className="text-xl">🛑</span>
                <p className="text-[11px] text-rose-800 font-bold leading-tight uppercase tracking-wide m-0">Safety: Follow carefully</p>
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => setShowAiPanel(true)} className="py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] flex flex-col items-center gap-2 active:scale-[0.97] transition-transform shadow-sm">
              <span className="text-2xl">🔄</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Taglish</span>
            </button>
            <button onClick={() => setShowAiPanel(true)} className="py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] flex flex-col items-center gap-2 active:scale-[0.97] transition-transform shadow-sm">
              <span className="text-2xl">✨</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Simplify</span>
            </button>
          </div>
        </div>
        <div className="mt-auto pt-8">
          <div className="flex gap-3 items-center">
            <button onClick={() => handleNextStep(step.nextStep)}
              className="flex-1 py-5 bg-teal-600 text-white font-bold rounded-2xl text-sm uppercase tracking-widest shadow-xl shadow-teal-100 active:scale-[0.98] transition-transform">
              Next Step
            </button>
            <button onClick={() => setShowAiPanel(true)}
              className="w-16 h-16 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-xl shadow-teal-200 border-4 border-white shrink-0 active:scale-[0.95] transition-transform">
              <MessageCircle size={28} />
            </button>
          </div>
          <div className="flex gap-3 mt-3">
            <button onClick={() => handleNextStep(step.nextStep)} className="flex-1 py-3 bg-slate-100 text-slate-400 font-bold rounded-xl text-[10px] uppercase tracking-widest">Skip</button>
            <button onClick={() => setWorkflowState('safety')} className="flex-1 py-3 bg-slate-100 text-slate-400 font-bold rounded-xl text-[10px] uppercase tracking-widest">Problem?</button>
          </div>
        </div>
        {showAiPanel && (
          <div className="absolute inset-0 bg-white z-50 flex flex-col animate-slide-up">
            <AIChatPanel contextText={task.title} currentStepInstruction={step.instruction} taglishTranslation={step.taglish} onClose={() => setShowAiPanel(false)} />
          </div>
        )}
      </Screen>
    );
  }

  /* ===== MATERIALS ===== */
  if (workflowState === 'materials') {
    return (
      <Screen subtitle="Preparation" title={task.title}>
        <div className="space-y-6 flex-1">
          <div className="bg-slate-50 border border-slate-100 p-6 rounded-[2rem]">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4 m-0">Materials Needed</p>
            <ul className="space-y-3">
              {task.materials.map((mat, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">✓</div>
                  <span className="text-base font-medium text-slate-700">{mat}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-slate-400 font-medium text-center m-0">⏱ Estimated: {task.estimatedTime}</p>
        </div>
        <div className="mt-auto pt-6 space-y-3">
          <button onClick={handleStart} className="w-full py-5 bg-teal-600 text-white font-bold rounded-2xl text-sm uppercase tracking-widest shadow-lg shadow-teal-100 active:scale-[0.98] transition-transform">
            I Have Everything
          </button>
          <button className="w-full py-4 bg-slate-100 text-slate-500 font-bold rounded-2xl text-xs uppercase tracking-widest">
            I'm Missing Something
          </button>
        </div>
      </Screen>
    );
  }

  /* ===== DECISION TREE ===== */
  if (workflowState === 'decision') {
    return (
      <Screen subtitle="Quick Question" title="Choose an option">
        <div className="flex-1 flex flex-col justify-center space-y-6">
          <h3 className="text-2xl font-bold text-slate-900 leading-tight m-0">{task.decisionTree.question}</h3>
          <div className="space-y-3">
            {task.decisionTree.options.map((opt, i) => (
              <button key={i} onClick={() => handleDecision(opt.nextStep)}
                className="w-full p-5 bg-slate-50 border border-slate-200 text-left font-bold text-slate-700 rounded-2xl active:scale-[0.98] transition-all text-base shadow-sm">
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </Screen>
    );
  }

  /* ===== SAFETY ===== */
  if (workflowState === 'safety') {
    return (
      <Screen subtitle="Safety Check" title="Action Paused">
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
          <div className="w-24 h-24 rounded-full bg-rose-50 flex items-center justify-center shadow-inner">
            <AlertTriangle size={48} className="text-rose-500" />
          </div>
          <h2 className="text-3xl font-bold text-rose-600 m-0">Safety First</h2>
          <p className="text-base text-slate-500 font-medium px-4 leading-relaxed m-0">
            This task may be too dangerous to continue.
          </p>
        </div>
        <div className="mt-auto pt-6 space-y-3">
          <button className="w-full py-5 bg-rose-600 text-white font-bold rounded-2xl text-sm uppercase tracking-widest shadow-xl shadow-rose-100">
            Find Professional Help
          </button>
          <button onClick={() => navigate('/home')} className="w-full py-4 bg-slate-100 text-slate-500 font-bold rounded-2xl text-xs uppercase tracking-widest">
            Back to Home
          </button>
        </div>
      </Screen>
    );
  }

  /* ===== COMPLETED ===== */
  if (workflowState === 'completed') {
    return (
      <Screen subtitle="Success" title="Task Completed">
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
          <div className="w-24 h-24 rounded-full bg-teal-50 flex items-center justify-center shadow-inner">
            <CheckCircle size={48} className="text-teal-500" />
          </div>
          <h2 className="text-3xl font-bold text-teal-600 m-0">All Done!</h2>
          <p className="text-base text-slate-500 font-medium leading-relaxed m-0">Great job safely completing this task. 🎉</p>
        </div>
        <div className="mt-auto pt-6 space-y-3">
          <button onClick={handleSave} className="w-full py-5 bg-teal-600 text-white font-bold rounded-2xl text-sm uppercase tracking-widest shadow-xl shadow-teal-100">
            Save to My Guides
          </button>
          <button onClick={() => navigate('/home')} className="w-full py-4 bg-slate-100 text-slate-500 font-bold rounded-2xl text-xs uppercase tracking-widest">
            Finish
          </button>
        </div>
      </Screen>
    );
  }

  return null;
}
