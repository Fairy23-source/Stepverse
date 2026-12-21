import React from 'react';
import { Award, BookOpen, CheckCircle2, ChevronRight, Clock, Flame, Gift, Globe, MessageCircle, Sparkles, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../data/i18n';
import { AvatarBadge, PetSprite } from '../components/Illustrations';

export const HomeDashboardScreen: React.FC = () => {
  const { state, navigate, addSteps } = useApp();
  const lang = state.user.language;
  const { steps, distanceKm, calories, activeMinutes } = state.todaySteps;
  const goal = state.user.dailyStepGoal;
  const progressPct = Math.min(100, Math.round((steps / goal) * 100));
  const remaining = Math.max(0, goal - steps);

  const activeWorld = state.worlds.find((w) => w.id === state.activeWorldId) ?? state.worlds[0];
  const activePet = state.pets.find((p) => p.id === state.activePetId) ?? state.pets[0];
  const claimableMissions = state.missions.filter((m) => m.completed && !m.claimed).length;
  const recentAchievements = state.achievements.filter((a) => a.unlocked).slice(-3);

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPct / 100) * circumference;
  const formattedDate = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });

  return (
    <div className="space-y-6 pb-8">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-sky-100/90 via-purple-100/80 to-pink-100/80 p-5 shadow-soft dark:from-indigo-950/80 dark:via-purple-950/60 dark:to-slate-900">
        <div className="flex items-center gap-3.5">
          <AvatarBadge avatarId={state.user.avatarId} size={54} />
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{formattedDate}</p>
            <h1 className="font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">{t(lang, 'hello')}, {state.user.name}!</h1>
            <p className="text-xs font-medium text-indigo-700 dark:text-indigo-300">{t(lang, 'adventureContinues')}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-2xl bg-white/80 px-3 py-1.5 text-xs font-bold text-slate-800 shadow-sm dark:bg-slate-800/80 dark:text-slate-200">🔥 {state.user.streakDays}d Streak</span>
          <span className="rounded-2xl bg-white/80 px-3 py-1.5 text-xs font-bold text-indigo-700 shadow-sm dark:bg-slate-800/80 dark:text-indigo-300">⚡ {state.user.worldEnergy} Energy</span>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-5">
        <div className="flex flex-col items-center justify-between rounded-3xl border border-slate-100 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 md:col-span-3">
          <div className="flex w-full items-center justify-between">
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">Lv.{state.user.level} • {state.user.xp}/500 XP</span>
            <button onClick={() => navigate('steps')} className="text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-300">Open Tracker →</button>
          </div>
          <div className="relative my-4 flex items-center justify-center">
            <svg width="164" height="164" className="-rotate-90">
              <circle cx="82" cy="82" r={radius} stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100 dark:text-slate-800" />
              <circle cx="82" cy="82" r={radius} stroke="url(#ringGrad)" strokeWidth="12" strokeLinecap="round" fill="transparent" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} className="transition-all duration-700" />
              <defs><linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#60A5FA" /><stop offset="50%" stopColor="#A78BFA" /><stop offset="100%" stopColor="#34D399" /></linearGradient></defs>
            </svg>
            <div className="absolute text-center">
              <div className="font-display text-3xl font-black text-slate-900 dark:text-white">{steps.toLocaleString()}</div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">/ {goal.toLocaleString()} goal</div>
              <div className="mt-0.5 text-xs font-extrabold text-indigo-600 dark:text-indigo-300">{progressPct}%</div>
            </div>
          </div>
          <p className="text-center text-sm font-semibold text-slate-700 dark:text-slate-200">
            {remaining > 0 ? `Only ${remaining.toLocaleString()} ${t(lang, 'untilReward')}` : `🎉 ${t(lang, 'goalReached')}`}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button onClick={() => addSteps(100, 'demo')} className="rounded-2xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700">+100 Demo Steps</button>
            <button onClick={() => addSteps(500, 'demo')} className="rounded-2xl bg-emerald-500 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-600">+500 Walk Boost</button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 md:col-span-2">
          <div className="rounded-3xl bg-sky-50/90 p-4 dark:bg-sky-950/40"><TrendingUp className="h-5 w-5 text-sky-600 dark:text-sky-300" /><div className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">{distanceKm} km</div><div className="text-xs font-medium text-slate-500 dark:text-slate-400">{t(lang, 'distance')}</div></div>
          <div className="rounded-3xl bg-rose-50/90 p-4 dark:bg-rose-950/40"><Flame className="h-5 w-5 text-rose-500 dark:text-rose-300" /><div className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">{calories}</div><div className="text-xs font-medium text-slate-500 dark:text-slate-400">{t(lang, 'calories')}</div></div>
          <div className="rounded-3xl bg-emerald-50/90 p-4 dark:bg-emerald-950/40"><Clock className="h-5 w-5 text-emerald-600 dark:text-emerald-300" /><div className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">{activeMinutes} min</div><div className="text-xs font-medium text-slate-500 dark:text-slate-400">{t(lang, 'activeTime')}</div></div>
          <button onClick={() => navigate('rewards')} className="rounded-3xl bg-amber-50/90 p-4 text-left transition hover:scale-[1.02] dark:bg-amber-950/40"><Gift className="h-5 w-5 text-amber-600 dark:text-amber-300" /><div className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">Treasure Chest</div><div className="text-xs font-medium text-amber-700 dark:text-amber-300">Open Rewards →</div></button>
        </div>
      </section>

      {claimableMissions > 0 && (
        <button onClick={() => navigate('missions')} className="flex w-full items-center justify-between rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-pink-50 px-5 py-3.5 text-left shadow-sm transition hover:scale-[1.01] dark:border-amber-800 dark:from-amber-950/40 dark:to-pink-950/30">
          <div className="flex items-center gap-3"><Sparkles className="h-5 w-5 text-amber-500" /><div><div className="text-sm font-extrabold text-slate-900 dark:text-white">{claimableMissions} Mission Reward{claimableMissions > 1 ? 's' : ''} Ready to Claim!</div><div className="text-xs text-slate-600 dark:text-slate-300">Tap to collect your coins and XP</div></div></div>
          <ChevronRight className="h-5 w-5 text-slate-500" />
        </button>
      )}

      <section className="grid gap-5 md:grid-cols-2">
        <div className={`rounded-3xl bg-gradient-to-br ${activeWorld.themeGradient} p-5 shadow-soft`}>
          <div className="flex items-start justify-between">
            <div><span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">{t(lang, 'worldPreview')}</span><h2 className="mt-1 font-display text-xl font-extrabold text-slate-900 dark:text-white">{activeWorld.name}</h2><p className="text-xs text-slate-600 dark:text-slate-300">{activeWorld.subtitle}</p></div>
            <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-slate-800 dark:bg-slate-900/70 dark:text-white">Lv.{activeWorld.level}</span>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{activeWorld.elements.filter((e) => e.unlocked).length}/{activeWorld.elements.length} Discoveries</span>
            <button onClick={() => navigate('world-explore', { worldId: activeWorld.id })} className="rounded-2xl bg-slate-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900">{t(lang, 'openWorld')}</button>
          </div>
        </div>
        <div className="flex items-center justify-between rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50 to-pink-50 p-5 shadow-soft dark:border-purple-900/50 dark:from-purple-950/50 dark:to-pink-950/40">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300">{t(lang, 'petPreview')}</span>
            <h2 className="mt-1 font-display text-xl font-extrabold text-slate-900 dark:text-white">{activePet.name}</h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">{activePet.species} • ❤️ {activePet.happiness}% Happy</p>
            <button onClick={() => navigate('pets')} className="mt-4 rounded-2xl bg-purple-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-purple-700">{t(lang, 'visitPets')}</button>
          </div>
          <PetSprite category={activePet.category} stage={activePet.stage} size={92} animated={!state.accessibility.reducedMotion} />
        </div>
      </section>

      {!state.accessibility.simpleMode && (
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <button onClick={() => navigate('missions')} className="flex flex-col items-start gap-2 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm transition hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900"><CheckCircle2 className="h-5 w-5 text-emerald-500" /><div className="text-sm font-bold text-slate-900 dark:text-white">{t(lang, 'dailyMissions')}</div><div className="text-xs text-slate-500">{state.missions.filter((m) => m.completed).length}/{state.missions.length} done</div></button>
          <button onClick={() => navigate('passport')} className="flex flex-col items-start gap-2 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm transition hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900"><Globe className="h-5 w-5 text-sky-500" /><div className="text-sm font-bold text-slate-900 dark:text-white">{t(lang, 'travelPassport')}</div><div className="text-xs text-slate-500">{state.destinations.filter((d) => d.completed).length}/7 stamps</div></button>
          <button onClick={() => navigate('ai')} className="flex flex-col items-start gap-2 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm transition hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900"><MessageCircle className="h-5 w-5 text-purple-500" /><div className="text-sm font-bold text-slate-900 dark:text-white">{t(lang, 'aiCompanion')}</div><div className="text-xs text-slate-500">Ask Astra for tips</div></button>
          <button onClick={() => navigate('story')} className="flex flex-col items-start gap-2 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm transition hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900"><BookOpen className="h-5 w-5 text-pink-500" /><div className="text-sm font-bold text-slate-900 dark:text-white">{t(lang, 'walkingStory')}</div><div className="text-xs text-slate-500">Monthly summary</div></button>
        </section>
      )}

      <section className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-display text-base font-extrabold text-slate-900 dark:text-white"><Award className="h-5 w-5 text-amber-500" /> Recent Achievements</h3>
          <button onClick={() => navigate('profile')} className="text-xs font-bold text-indigo-600 dark:text-indigo-300">View All</button>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {recentAchievements.map((ach) => (
            <div key={ach.id} className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/70">
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">🏅 {ach.title}</div>
              <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{ach.description}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};