import React, { useState } from 'react';
import { ArrowLeft, Calendar, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ActivityHistoryScreen: React.FC = () => {
  const { state, navigate } = useApp();
  const [range, setRange] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const combinedRecords = [...state.history, state.todaySteps];
  const visibleRecords = range === 'daily' ? combinedRecords.slice(-5) : range === 'weekly' ? combinedRecords.slice(-7) : combinedRecords;
  const maxSteps = Math.max(state.user.dailyStepGoal, ...visibleRecords.map((r) => r.steps), 1000);
  const totalSteps = visibleRecords.reduce((s, r) => s + r.steps, 0);
  const avgSteps = Math.round(totalSteps / Math.max(1, visibleRecords.length));
  const bestDay = visibleRecords.reduce((best, cur) => (cur.steps > best.steps ? cur : best), visibleRecords[0]);

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('steps')} className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200">
          <ArrowLeft className="h-4 w-4" /> Step Tracker
        </button>
        <div className="flex rounded-2xl bg-slate-100 p-1 dark:bg-slate-800">
          {(['daily', 'weekly', 'monthly'] as const).map((tab) => (
            <button key={tab} onClick={() => setRange(tab)} className={`rounded-xl px-3 py-1.5 text-xs font-bold capitalize transition ${range === tab ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-300' : 'text-slate-500'}`}>{tab}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-3xl bg-indigo-50 p-4 dark:bg-indigo-950/50"><div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-300">Total Steps</div><div className="mt-1 text-lg font-black text-slate-900 dark:text-white">{totalSteps.toLocaleString()}</div></div>
        <div className="rounded-3xl bg-emerald-50 p-4 dark:bg-emerald-950/50"><div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-300">Daily Avg</div><div className="mt-1 text-lg font-black text-slate-900 dark:text-white">{avgSteps.toLocaleString()}</div></div>
        <div className="rounded-3xl bg-amber-50 p-4 dark:bg-amber-950/50"><div className="flex items-center gap-1 text-[11px] font-bold text-amber-600 dark:text-amber-300"><Trophy className="h-3.5 w-3.5" /> Personal Best</div><div className="mt-1 text-lg font-black text-slate-900 dark:text-white">{state.user.bestDailySteps.toLocaleString()}</div></div>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-slate-900 dark:text-white"><Calendar className="h-4 w-4 text-indigo-500" /> {range.toUpperCase()} Step Activity</h2>
          <span className="text-xs text-slate-500">Best shown: {bestDay.steps.toLocaleString()}</span>
        </div>
        <div className="flex h-44 items-end gap-2 pt-4">
          {visibleRecords.map((rec) => {
            const heightPct = Math.max(8, Math.round((rec.steps / maxSteps) * 100));
            const metGoal = rec.steps >= state.user.dailyStepGoal;
            return (
              <div key={rec.date} className="group flex flex-1 flex-col items-center gap-1.5">
                <div className="text-[10px] font-bold text-slate-500 opacity-0 transition group-hover:opacity-100">{rec.steps}</div>
                <div className="flex h-32 w-full items-end">
                  <div style={{ height: `${heightPct}%` }} className={`w-full rounded-t-xl transition-all ${metGoal ? 'bg-gradient-to-t from-emerald-400 to-teal-300' : 'bg-gradient-to-t from-indigo-400 to-sky-300'}`} />
                </div>
                <span className="text-[10px] font-semibold text-slate-400">{rec.date.slice(5)}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h3 className="mb-3 font-display text-base font-extrabold text-slate-900 dark:text-white">Step Log</h3>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {[...visibleRecords].reverse().map((r) => (
            <div key={r.date} className="flex items-center justify-between py-3 text-xs">
              <div><div className="font-bold text-slate-900 dark:text-white">{r.date}</div><div className="text-slate-500">{r.distanceKm} km • {r.calories} kcal • {r.activeMinutes} min</div></div>
              <div className="text-right"><div className="text-sm font-extrabold text-indigo-600 dark:text-indigo-300">{r.steps.toLocaleString()} steps</div><div className="text-[10px] uppercase text-slate-400">{r.source}</div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};