import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, X } from 'lucide-react';

export default function AIChatPanel({ contextText, currentStepInstruction, taglishTranslation, onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => { scrollToBottom(); }, [messages, isTyping]);

  const handleSend = (overrideMsg) => {
    const userMsg = (overrideMsg || input).trim();
    if (!userMsg) return;

    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let aiResponse = "I'm here to help with this specific step! Can you clarify your question?";
      const lower = userMsg.toLowerCase();

      if (lower.includes('taglish') || lower.includes('filipino')) {
        aiResponse = taglishTranslation
          ? `Here's the Taglish explanation:\n\n"${taglishTranslation}"`
          : "Sorry, I don't have a Taglish translation for this step yet.";
      } else if (lower.includes('simple') || lower.includes('simpler')) {
        aiResponse = `Simply put: ${currentStepInstruction}\n\nDon't worry about getting it perfect — just follow the step carefully!`;
      } else if (lower.includes('why')) {
        aiResponse = "This step is necessary to make sure the task is done effectively and safely. Skipping it might cause the fix to not work properly.";
      } else if (lower.includes('dangerous') || lower.includes('chemical') || lower.includes('mix') || lower.includes('bleach')) {
        aiResponse = "⚠️ SAFETY: ASiKaso does not recommend mixing chemicals or attempting advanced repairs. If you feel unsafe, please stop immediately and call a professional.";
      } else if (lower.includes('avoid')) {
        aiResponse = "Good question! Avoid using harsh chemicals, mixing cleaning agents, or touching electrical parts while wet. When in doubt, stop and consult a professional.";
      }

      setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-full font-['Outfit','Inter',sans-serif] animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
            <Bot size={22} />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">ASiKaso AI</h3>
            <p className="text-[10px] text-teal-600 font-bold uppercase tracking-widest">Task Assistant</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <X size={18} />
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-4 space-y-3">
        {messages.length === 0 && (
          <div className="bg-teal-50 border border-teal-100 p-5 rounded-[1.5rem] text-center">
            <p className="text-sm font-bold text-teal-800 mb-1">👋 Hi! I'm ASiKaso AI.</p>
            <p className="text-[11px] text-teal-600">Ask me to simplify, explain in Taglish, or tell you why this step matters!</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] px-4 py-3 rounded-[1.2rem] text-sm font-medium leading-relaxed whitespace-pre-wrap ${
              msg.sender === 'user'
                ? 'bg-teal-600 text-white rounded-br-md'
                : 'bg-slate-100 text-slate-800 rounded-bl-md'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-100 px-4 py-3 rounded-[1.2rem] rounded-bl-md">
              <div className="typing-indicator"><span></span><span></span><span></span></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2 pb-3">
        <button onClick={() => handleSend('Explain in Taglish')} className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-[1.2rem] text-[10px] uppercase tracking-widest active:scale-[0.97] transition-transform">
          🔄 Taglish
        </button>
        <button onClick={() => handleSend('Simplify this')} className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-[1.2rem] text-[10px] uppercase tracking-widest active:scale-[0.97] transition-transform">
          ✨ Simplify
        </button>
        <button onClick={() => handleSend('Why do I need to do this?')} className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-[1.2rem] text-[10px] uppercase tracking-widest active:scale-[0.97] transition-transform">
          ❓ Why
        </button>
      </div>

      {/* Input */}
      <div className="flex gap-2 pt-2 border-t border-slate-100">
        <input 
          type="text"
          placeholder="Ask about this step..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="flex-1 px-4 py-3 border border-slate-200 rounded-[1.2rem] text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-400 font-['Inter']"
        />
        <button 
          onClick={() => handleSend()}
          disabled={isTyping}
          className="w-12 h-12 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-lg shadow-teal-200 active:scale-[0.95] transition-transform disabled:opacity-50"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
