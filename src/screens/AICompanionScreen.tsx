import React, { useRef, useState } from 'react';
import { ArrowLeft, Info, Send, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

const QUICK_PROMPTS = ['How is my walking trend?', 'Suggest a gentle goal for today', 'Which destination or mission next?', 'How is my virtual pet doing?'];

export const AICompanionScreen: React.FC = () => {
  const { state, sendChatMessage, navigate } = useApp();
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const handleSend = async (text: string) => {
    const clean = text.trim();
    if (!clean || sending) return;
    setInput('');
    setSending(true);
    await sendChatMessage(clean);
    setSending(false);
    window.setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
  };

  return (
    <div className="flex flex-col space-y-4 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('home')} className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"><ArrowLeft className="h-4 w-4" /> Dashboard</button>
        <span className="rounded-full bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-700 dark:bg-purple-950 dark:text-purple-300">✨ Astra • AI Walking Companion</span>
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl border border-sky-200 bg-sky-50/80 p-3 text-[11px] text-sky-900 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <span>Astra provides motivation, trend summaries, and mission tips based on your STEPVERSE activity. Astra does not provide medical advice or diagnoses.</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {QUICK_PROMPTS.map((q) => (
          <button key={q} onClick={() => handleSend(q)} className="rounded-full border border-purple-200 bg-purple-50/80 px-3 py-1.5 text-xs font-bold text-purple-700 transition hover:bg-purple-100 dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-200">{q}</button>
        ))}
      </div>

      <div className="h-[360px] space-y-3 overflow-y-auto rounded-3xl border border-slate-100 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        {state.chatMessages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${msg.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'}`}>
              {msg.sender === 'ai' && <div className="mb-1 flex items-center gap-1 text-[10px] font-extrabold uppercase text-purple-600 dark:text-purple-300"><Sparkles className="h-3 w-3" /> Astra</div>}
              <p>{msg.text}</p>
              <div className={`mt-1 text-[10px] ${msg.sender === 'user' ? 'text-indigo-200' : 'text-slate-400'}`}>{msg.timestamp}</div>
            </div>
          </div>
        ))}
        {sending && <div className="text-xs font-semibold italic text-slate-400">Astra is checking your walking progress...</div>}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); void handleSend(input); }} className="flex items-center gap-2">
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask Astra about your progress, goals, or worlds..." className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs shadow-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
        <button type="submit" disabled={sending || !input.trim()} className="inline-flex items-center gap-1.5 rounded-2xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-50"><Send className="h-4 w-4" /> Send</button>
      </form>
    </div>
  );
};