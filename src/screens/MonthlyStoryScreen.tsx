import React from 'react';
import { ArrowLeft, Copy, Download, Share2, Sparkles, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MonthlyStoryScreen: React.FC = () => {
  const { state, navigate, notify } = useApp();
  const allDays = [...state.history, state.todaySteps];
  const totalSteps = allDays.reduce((s, d) => s + d.steps, 0);
  const totalDistance = Number(allDays.reduce((s, d) => s + d.distanceKm, 0).toFixed(1));
  const mostActiveDay = allDays.reduce((best, cur) => (cur.steps > best.steps ? cur : best), allDays[0]);
  const worldsUnlocked = state.worlds.filter((w) => w.unlocked).length;
  const petsDiscovered = state.pets.filter((p) => p.unlocked).length;
  const missionsDone = state.missions.filter((m) => m.completed).length;
  const achievementsEarned = state.achievements.filter((a) => a.unlocked).length;
  const improvementPct = 18;
  const monthTitle = new Date().toLocaleDateString(undefined, { month: 'long', year: 'numeric' });

  const shareSummaryText = [
    `🌍 My STEPVERSE Walking Story — ${monthTitle}`,
    `👣 Total Steps: ${totalSteps.toLocaleString()}`,
    `📍 Distance Walked: ${totalDistance} km`,
    `🏆 Best Day: ${mostActiveDay.steps.toLocaleString()} steps (${mostActiveDay.date})`,
    `🌲 Worlds Unlocked: ${worldsUnlocked}/6 • 🐾 Pets: ${petsDiscovered}/6`,
    `📈 +${improvementPct}% improvement over last month!`,
    `"Your world moves when you do."`,
  ].join('\n');

  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(shareSummaryText); notify('Monthly Walking Story copied!'); }
    catch { notify('Copy blocked by browser — try Download Card instead.'); }
  };

  const handleDownloadCard = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 900; canvas.height = 520;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const grad = ctx.createLinearGradient(0, 0, 900, 520);
    grad.addColorStop(0, '#E0F2FE'); grad.addColorStop(0.5, '#EDE9FE'); grad.addColorStop(1, '#D1FAE5');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 900, 520);
    ctx.fillStyle = '#1E293B'; ctx.font = 'bold 34px sans-serif'; ctx.fillText(`STEPVERSE • ${monthTitle} Story`, 48, 72);
    ctx.fillStyle = '#4F46E5'; ctx.font = 'bold 22px sans-serif'; ctx.fillText(`Explorer: ${state.user.name} (Level ${state.user.level})`, 48, 114);
    const stats = [
      `Total Steps: ${totalSteps.toLocaleString()}`,
      `Distance Covered: ${totalDistance} km`,
      `Most Active Day: ${mostActiveDay.steps.toLocaleString()} steps (${mostActiveDay.date})`,
      `Personal Record: ${state.user.bestDailySteps.toLocaleString()} steps`,
      `Worlds Unlocked: ${worldsUnlocked}/6  |  Pets Discovered: ${petsDiscovered}/6`,
      `Missions Done: ${missionsDone}  |  Achievements: ${achievementsEarned}`,
      `Monthly Growth: +${improvementPct}% vs previous month`,
    ];
    ctx.fillStyle = '#0F172A'; ctx.font = '600 24px sans-serif';
    stats.forEach((line, idx) => ctx.fillText(line, 48, 178 + idx * 42));
    ctx.fillStyle = '#64748B'; ctx.font = 'italic 18px sans-serif';
    ctx.fillText('Every step matters. Every person belongs. — Your world moves when you do.', 48, 482);
    const link = document.createElement('a');
    link.download = `stepverse-story-${monthTitle.replace(/\s+/g, '-').toLowerCase()}.png`;
    link.href = canvas.toDataURL('image/png'); link.click();
    notify('Downloaded your shareable Walking Story card!');
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('home')} className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"><ArrowLeft className="h-4 w-4" /> Dashboard</button>
        <span className="rounded-full bg-pink-50 px-3.5 py-1.5 text-xs font-bold text-pink-600 dark:bg-pink-950 dark:text-pink-300">{monthTitle}</span>
      </div>
      <div className="rounded-3xl bg-gradient-to-br from-sky-100 via-purple-100 to-emerald-100 p-6 shadow-glow dark:from-indigo-950 dark:via-purple-950/80 dark:to-emerald-950/70">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300"><Sparkles className="h-3.5 w-3.5" /> Your Walking Story</span>
            <h1 className="mt-1 font-display text-2xl font-black text-slate-900 dark:text-white">{state.user.name}&apos;s Monthly Adventure</h1>
          </div>
          <div className="inline-flex items-center gap-1 rounded-2xl bg-white/85 px-3 py-1.5 text-xs font-extrabold text-emerald-700 dark:bg-slate-900/80 dark:text-emerald-300"><TrendingUp className="h-4 w-4" /> +{improvementPct}% vs last month</div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-white/85 p-3.5 dark:bg-slate-900/80"><div className="text-[11px] font-bold text-slate-500">Total Steps</div><div className="mt-1 text-xl font-black text-slate-900 dark:text-white">{totalSteps.toLocaleString()}</div></div>
          <div className="rounded-2xl bg-white/85 p-3.5 dark:bg-slate-900/80"><div className="text-[11px] font-bold text-slate-500">Total Distance</div><div className="mt-1 text-xl font-black text-slate-900 dark:text-white">{totalDistance} km</div></div>
          <div className="rounded-2xl bg-white/85 p-3.5 dark:bg-slate-900/80"><div className="text-[11px] font-bold text-slate-500">Most Active Day</div><div className="mt-1 text-lg font-black text-indigo-600 dark:text-indigo-300">{mostActiveDay.steps.toLocaleString()}</div><div className="text-[10px] text-slate-400">{mostActiveDay.date}</div></div>
          <div className="rounded-2xl bg-white/85 p-3.5 dark:bg-slate-900/80"><div className="text-[11px] font-bold text-slate-500">Personal Record</div><div className="mt-1 text-lg font-black text-amber-600 dark:text-amber-300">{state.user.bestDailySteps.toLocaleString()}</div></div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-white/75 p-3 text-xs font-bold text-slate-800 dark:bg-slate-900/70 dark:text-slate-100">🌲 Worlds: {worldsUnlocked}/6</div>
          <div className="rounded-2xl bg-white/75 p-3 text-xs font-bold text-slate-800 dark:bg-slate-900/70 dark:text-slate-100">🐾 Pets: {petsDiscovered}/6</div>
          <div className="rounded-2xl bg-white/75 p-3 text-xs font-bold text-slate-800 dark:bg-slate-900/70 dark:text-slate-100">✅ Missions: {missionsDone}</div>
          <div className="rounded-2xl bg-white/75 p-3 text-xs font-bold text-slate-800 dark:bg-slate-900/70 dark:text-slate-100">🏅 Badges: {achievementsEarned}</div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <button onClick={handleDownloadCard} className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-slate-800 dark:bg-white dark:text-slate-900"><Download className="h-4 w-4" /> Download Card (PNG)</button>
          <button onClick={handleCopy} className="inline-flex items-center gap-2 rounded-2xl bg-white/90 px-4 py-2.5 text-xs font-bold text-indigo-700 shadow-sm hover:bg-white dark:bg-slate-800 dark:text-indigo-200"><Copy className="h-4 w-4" /> Copy Summary</button>
          {typeof navigator !== 'undefined' && 'share' in navigator && (
            <button onClick={() => { void navigator.share({ title: 'My STEPVERSE Story', text: shareSummaryText }).catch(() => {}); }} className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white"><Share2 className="h-4 w-4" /> Share</button>
          )}
        </div>
      </div>
    </div>
  );
};