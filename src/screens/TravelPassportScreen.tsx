import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Globe, Stamp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DestinationArt } from '../components/Illustrations';

export const TravelPassportScreen: React.FC = () => {
  const { state, contributeToDestination, navigate } = useApp();
  const [selectedId, setSelectedId] = useState(state.destinations[0].id);
  const selected = state.destinations.find((d) => d.id === selectedId) ?? state.destinations[0];
  const stampedCount = state.destinations.filter((d) => d.completed).length;

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('world')} className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"><ArrowLeft className="h-4 w-4" /> Explore Hub</button>
        <span className="rounded-full bg-sky-50 px-3.5 py-1.5 text-xs font-extrabold text-sky-700 dark:bg-sky-950 dark:text-sky-300">🛂 {stampedCount}/7 Stamps Collected</span>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <DestinationArt id={selected.id} accent={selected.accent} />
        <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">{selected.country}</h1>
              {selected.completed && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-extrabold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><Stamp className="h-3.5 w-3.5" /> Stamped {selected.stampedDate}</span>}
            </div>
            <p className="text-xs font-bold text-indigo-600 dark:text-indigo-300">{selected.landmark}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{selected.tagline}</p>
          </div>
          {!selected.completed && <button onClick={() => contributeToDestination(selected.id, 500)} className="rounded-2xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700">+500 Journey Steps</button>}
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-300"><span>{selected.missionText}</span><span>{selected.stepsProgress.toLocaleString()} / {selected.stepsRequired.toLocaleString()}</span></div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div style={{ width: `${Math.min(100, Math.round((selected.stepsProgress / selected.stepsRequired) * 100))}%` }} className="h-full rounded-full bg-sky-500 transition-all" /></div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
            <div className="text-xs font-extrabold text-slate-900 dark:text-white">📖 Educational Facts</div>
            <ul className="mt-1.5 space-y-1 text-xs text-slate-600 dark:text-slate-300">{selected.facts.map((f, i) => <li key={i}>• {f}</li>)}</ul>
          </div>
          <div className="rounded-2xl bg-amber-50/70 p-3.5 dark:bg-amber-950/30">
            <div className="text-xs font-extrabold text-amber-800 dark:text-amber-300">🃏 Collectible & Reward</div>
            <p className="mt-1 text-xs text-slate-700 dark:text-slate-200">{selected.collectibleTitle}</p>
            <p className="mt-1 text-xs font-bold text-amber-600">+🪙 {selected.rewardCoins} Completion Bonus</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {state.destinations.map((d) => (
          <button key={d.id} onClick={() => setSelectedId(d.id)} className={`rounded-2xl border p-3 text-left transition ${d.id === selected.id ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/50' : 'border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900'}`}>
            <div className="flex items-center justify-between"><Globe className="h-4 w-4 text-sky-500" />{d.completed && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}</div>
            <div className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">{d.country}</div>
            <div className="text-[11px] text-slate-500">{Math.min(100, Math.round((d.stepsProgress / d.stepsRequired) * 100))}% complete</div>
          </button>
        ))}
      </div>
    </div>
  );
};