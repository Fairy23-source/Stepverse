import React from 'react';
import { Compass, Globe, Lock, PawPrint, Sparkles, Unlock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const LivingWorldScreen: React.FC = () => {
  const { state, navigate, unlockWorld } = useApp();
  return (
    <div className="space-y-6 pb-8">
      <div className="grid grid-cols-3 gap-2.5">
        <button onClick={() => navigate('world')} className="flex items-center justify-center gap-1.5 rounded-2xl bg-indigo-600 py-3 text-xs font-bold text-white shadow-sm"><Compass className="h-4 w-4" /> Worlds</button>
        <button onClick={() => navigate('pets')} className="flex items-center justify-center gap-1.5 rounded-2xl bg-white py-3 text-xs font-bold text-slate-700 shadow-sm hover:bg-purple-50 dark:bg-slate-900 dark:text-slate-200"><PawPrint className="h-4 w-4 text-purple-500" /> Pet Centre</button>
        <button onClick={() => navigate('passport')} className="flex items-center justify-center gap-1.5 rounded-2xl bg-white py-3 text-xs font-bold text-slate-700 shadow-sm hover:bg-sky-50 dark:bg-slate-900 dark:text-slate-200"><Globe className="h-4 w-4 text-sky-500" /> Passport</button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-emerald-100 via-sky-100 to-purple-100 p-5 shadow-soft dark:from-emerald-950/60 dark:via-slate-900 dark:to-purple-950/60">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Living World Universe</h1>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Every step generates World Energy. Your worlds are permanent and never decay if you rest!</p>
        </div>
        <div className="rounded-2xl bg-white/90 px-4 py-2.5 text-center shadow-sm dark:bg-slate-900/90">
          <div className="text-[11px] font-bold text-slate-500">Available Energy</div>
          <div className="text-xl font-black text-emerald-600 dark:text-emerald-400">⚡ {state.user.worldEnergy.toLocaleString()}</div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {state.worlds.map((world) => {
          const unlockedNodes = world.elements.filter((e) => e.unlocked).length;
          const unlockEnergyNeeded = Math.round(world.unlockCostSteps * 0.35);
          return (
            <div key={world.id} className={`flex flex-col justify-between rounded-3xl bg-gradient-to-br ${world.themeGradient} p-5 shadow-soft transition hover:-translate-y-0.5`}>
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-extrabold text-slate-700 dark:bg-slate-900/70 dark:text-slate-200">{world.unlocked ? `Level ${world.level}` : `Unlock: ⚡ ${unlockEnergyNeeded}`}</span>
                  {world.unlocked ? <Sparkles className="h-4 w-4 text-amber-500" /> : <Lock className="h-4 w-4 text-slate-500" />}
                </div>
                <h2 className="mt-3 font-display text-xl font-extrabold text-slate-900 dark:text-white">{world.name}</h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{world.subtitle}</p>
              </div>
              <div className="mt-5">
                <div className="mb-2 flex justify-between text-xs font-bold text-slate-700 dark:text-slate-200"><span>Discoveries</span><span>{unlockedNodes}/{world.elements.length}</span></div>
                <div className="mb-4 h-2 overflow-hidden rounded-full bg-white/70 dark:bg-slate-800">
                  <div style={{ width: `${Math.round((unlockedNodes / world.elements.length) * 100)}%` }} className="h-full rounded-full bg-emerald-500 transition-all" />
                </div>
                {world.unlocked ? (
                  <button onClick={() => navigate('world-explore', { worldId: world.id })} className="w-full rounded-2xl bg-slate-900 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900">Enter & Build World →</button>
                ) : (
                  <button onClick={() => unlockWorld(world.id)} className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl bg-indigo-600 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700">
                    <Unlock className="h-3.5 w-3.5" /> Unlock World (⚡ {unlockEnergyNeeded})
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};