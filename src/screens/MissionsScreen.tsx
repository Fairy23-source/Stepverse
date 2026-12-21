import React from 'react';
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MissionsScreen: React.FC = () => {
  const { state, claimMission, navigate } = useApp();
  return (
    <div className="space-y-5 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('home')} className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"><ArrowLeft className="h-4 w-4" /> Dashboard</button>
        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">Tailored to {state.user.activityLevel} pace</span>
      </div>
      <div className="rounded-3xl bg-gradient-to-r from-emerald-100 via-teal-50 to-sky-100 p-5 shadow-soft dark:from-emerald-950/60 dark:via-slate-900 dark:to-sky-950/50">
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Daily Missions</h1>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Personalized for your {state.user.dailyStepGoal.toLocaleString()}-step daily goal. Consistency is rewarded!</p>
      </div>
      <div className="space-y-3">
        {state.missions.map((mission) => {
          const pct = Math.min(100, Math.round((mission.currentValue / mission.targetValue) * 100));
          return (
            <div key={mission.id} className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">{mission.category}</span>
                  <h2 className="mt-1.5 font-display text-base font-extrabold text-slate-900 dark:text-white">{mission.title}</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{mission.description}</p>
                </div>
                <div className="text-right text-xs font-bold"><div className="text-amber-600">🪙 +{mission.rewardCoins}</div><div className="text-indigo-600 dark:text-indigo-300">✨ +{mission.rewardXp} XP</div></div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div style={{ width: `${pct}%` }} className="h-full rounded-full bg-emerald-500 transition-all" /></div>
                <span className="text-xs font-bold text-slate-500">{pct}%</span>
              </div>
              <div className="mt-4 flex justify-end">
                {mission.claimed ? (
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-600"><CheckCircle2 className="h-4 w-4" /> Claimed</span>
                ) : mission.completed ? (
                  <button onClick={() => claimMission(mission.id)} className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-amber-500 to-pink-500 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:opacity-95"><Sparkles className="h-3.5 w-3.5" /> Claim Reward</button>
                ) : (
                  <span className="text-xs font-semibold text-slate-400">{mission.currentValue.toLocaleString()} / {mission.targetValue.toLocaleString()}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};