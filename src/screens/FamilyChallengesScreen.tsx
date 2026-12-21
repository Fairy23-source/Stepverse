import React from 'react';
import { ArrowLeft, Footprints, HeartHandshake, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AvatarBadge } from '../components/Illustrations';

export const FamilyChallengesScreen: React.FC = () => {
  const { state, contributeFamilySteps, claimFamilyReward, navigate } = useApp();
  const exp = state.familyExpedition;
  const totalSteps = exp.members.reduce((sum, m) => sum + m.stepsContributed, 0);
  const pct = Math.min(100, Math.round((totalSteps / exp.goalSteps) * 100));
  const completed = totalSteps >= exp.goalSteps;

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('community')} className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"><ArrowLeft className="h-4 w-4" /> Community</button>
        <span className="rounded-full bg-pink-50 px-3.5 py-1.5 text-xs font-bold text-pink-600 dark:bg-pink-950 dark:text-pink-300">Walk Together, Even Apart</span>
      </div>

      <div className="rounded-3xl bg-gradient-to-br from-pink-100 via-purple-100 to-sky-100 p-6 shadow-soft dark:from-pink-950/60 dark:via-purple-950/50 dark:to-sky-950/50">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-purple-700 dark:text-purple-300"><HeartHandshake className="h-4 w-4" /> Shared Virtual World Expedition</div>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white">{exp.title}</h1>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Family members across different cities contribute steps toward one shared island!</p>
        <div className="mt-5 rounded-2xl bg-white/85 p-4 dark:bg-slate-900/80">
          <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-200"><span>Shared Journey Progress</span><span>{totalSteps.toLocaleString()} / {exp.goalSteps.toLocaleString()} steps ({pct}%)</span></div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div style={{ width: `${pct}%` }} className="h-full rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 transition-all" /></div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => contributeFamilySteps(500)} className="inline-flex items-center gap-1.5 rounded-2xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"><Footprints className="h-3.5 w-3.5" /> Contribute +500 Steps</button>
            {completed && !exp.claimed && (
              <button onClick={claimFamilyReward} className="inline-flex items-center gap-1.5 rounded-2xl bg-amber-500 px-4 py-2 text-xs font-bold text-white"><Sparkles className="h-3.5 w-3.5" /> Claim Group Bonus (+🪙 {exp.rewardCoins})</button>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 font-display text-base font-extrabold text-slate-900 dark:text-white">Family Expedition Crew</h2>
        <div className="space-y-3">
          {exp.members.map((m) => (
            <div key={m.id} className="flex items-center justify-between rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/70">
              <div className="flex items-center gap-3"><AvatarBadge avatarId={m.avatarId} size={40} /><span className="text-sm font-bold text-slate-900 dark:text-white">{m.name}</span></div>
              <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-300">{m.stepsContributed.toLocaleString()} steps</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};