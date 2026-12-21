import React, { useState } from 'react';
import { ArrowLeft, Gift, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RewardItem } from '../types/stepverse';

export const RewardsScreen: React.FC = () => {
  const { state, openMysteryChest, navigate } = useApp();
  const [shakingTier, setShakingTier] = useState<string | null>(null);
  const [lastDrop, setLastDrop] = useState<{ reward?: RewardItem; coins: number; xp: number } | null>(null);

  const handleOpen = (tier: 'bronze' | 'silver' | 'cosmic') => {
    setShakingTier(tier);
    window.setTimeout(() => {
      setShakingTier(null);
      const result = openMysteryChest(tier);
      if (result) setLastDrop(result);
    }, 650);
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('home')} className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"><ArrowLeft className="h-4 w-4" /> Dashboard</button>
        <span className="rounded-full bg-amber-50 px-4 py-1.5 text-xs font-extrabold text-amber-700 dark:bg-amber-950 dark:text-amber-300">🪙 {state.user.coins.toLocaleString()} Coins</span>
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-amber-100 via-pink-100 to-purple-100 p-6 shadow-soft dark:from-amber-950/60 dark:via-rose-950/50 dark:to-purple-950/60">
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Mystery Treasure Vault</h1>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Spend coins earned from walking and missions to unlock rare outfits, world decor, and collectible cards!</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            { id: 'bronze' as const, title: 'Meadow Chest', cost: 80, emoji: '🧰', desc: 'Coins + XP + Item chance' },
            { id: 'silver' as const, title: 'Starlight Chest', cost: 160, emoji: '🎁', desc: 'Higher Rare drop chance' },
            { id: 'cosmic' as const, title: 'Cosmic Chest', cost: 280, emoji: '👑', desc: 'Epic themes & accessories' },
          ].map((chest) => (
            <button key={chest.id} onClick={() => handleOpen(chest.id)} className="flex flex-col items-center rounded-3xl bg-white/90 p-5 text-center shadow-sm transition hover:scale-[1.03] dark:bg-slate-900/90">
              <span className={`text-4xl ${shakingTier === chest.id ? 'animate-chest-shake' : ''}`}>{chest.emoji}</span>
              <div className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">{chest.title}</div>
              <div className="text-[11px] text-slate-500">{chest.desc}</div>
              <span className="mt-3 rounded-full bg-amber-500 px-3.5 py-1 text-xs font-extrabold text-white">Open • 🪙 {chest.cost}</span>
            </button>
          ))}
        </div>
        {lastDrop && (
          <div className="mt-4 rounded-2xl border border-amber-300 bg-white/95 p-4 text-center shadow-sm dark:border-amber-700 dark:bg-slate-900">
            <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-600 dark:text-amber-300"><Sparkles className="h-4 w-4" /> Treasure Opened!</div>
            <p className="mt-1 text-xs text-slate-700 dark:text-slate-200">You received <strong>+{lastDrop.coins} Coins</strong> & <strong>+{lastDrop.xp} XP</strong>{lastDrop.reward ? ` and unlocked "${lastDrop.reward.title}"!` : '!'}</p>
          </div>
        )}
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 flex items-center gap-2 font-display text-base font-extrabold text-slate-900 dark:text-white"><Gift className="h-5 w-5 text-pink-500" /> Collectible Vault</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {state.rewards.map((item) => (
            <div key={item.id} className={`rounded-2xl border p-4 ${item.unlocked ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900 dark:bg-emerald-950/20' : 'border-slate-100 bg-slate-50 opacity-70 dark:border-slate-800 dark:bg-slate-800/40'}`}>
              <div className="flex items-center justify-between"><span className="text-sm font-extrabold text-slate-900 dark:text-white">{item.unlocked ? '✨' : '🔒'} {item.title}</span><span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{item.rarity}</span></div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};