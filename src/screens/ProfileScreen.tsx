import React, { useState } from 'react';
import { Accessibility, Award, BookOpen, LogOut, MessageCircle, Settings, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AvatarBadge } from '../components/Illustrations';
import { ActivityLevel, AgeGroup } from '../types/stepverse';
import { t } from '../data/i18n';

const AVATARS = ['astronaut', 'botanist', 'stargazer', 'adventurer', 'ranger'];

export const ProfileScreen: React.FC = () => {
  const { state, updateUserProfile, updateDailyGoal, navigate, logout } = useApp();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(state.user.name);
  const [avatarId, setAvatarId] = useState(state.user.avatarId);
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(state.user.ageGroup);
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(state.user.activityLevel);
  const [goal, setGoal] = useState(state.user.dailyStepGoal);
  const lang = state.user.language;
  const unlockedOutfits = state.rewards.filter((r) => r.unlocked && r.category === 'avatar_outfit');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name: name.trim() || state.user.name, avatarId, ageGroup, activityLevel, parentManaged: ageGroup === 'child' });
    updateDailyGoal(goal);
    setEditing(false);
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="rounded-3xl bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 p-6 shadow-soft dark:from-indigo-950/70 dark:via-slate-900 dark:to-purple-950/60">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <AvatarBadge avatarId={state.user.avatarId} size={68} />
            <div>
              <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">{state.user.name}</h1>
              <p className="text-xs text-slate-600 dark:text-slate-300">Level {state.user.level} Explorer • {state.user.equippedOutfit}</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold capitalize text-indigo-700 dark:bg-slate-800 dark:text-indigo-300">{state.user.ageGroup}</span>
                <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-slate-800 dark:text-emerald-300">Goal: {state.user.dailyStepGoal.toLocaleString()}</span>
                {state.user.parentManaged && <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800"><Shield className="h-3 w-3" /> Parent-Managed</span>}
              </div>
            </div>
          </div>
          <button onClick={() => setEditing((v) => !v)} className="rounded-2xl bg-slate-900 px-4 py-2 text-xs font-bold text-white dark:bg-white dark:text-slate-900">{editing ? 'Cancel' : 'Edit Profile'}</button>
        </div>

        {editing && (
          <form onSubmit={handleSave} className="mt-5 space-y-4 rounded-2xl bg-white/90 p-4 dark:bg-slate-900/90">
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Name</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white" /></div>
              <div><label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Daily Goal</label><input type="number" min={1500} max={25000} step={500} value={goal} onChange={(e) => setGoal(Number(e.target.value))} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white" /></div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Age Group</label><select value={ageGroup} onChange={(e) => setAgeGroup(e.target.value as AgeGroup)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"><option value="child">Child</option><option value="teen">Teenager</option><option value="adult">Adult</option><option value="senior">Senior Citizen</option></select></div>
              <div><label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Activity Level</label><select value={activityLevel} onChange={(e) => setActivityLevel(e.target.value as ActivityLevel)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"><option value="gentle">Gentle</option><option value="moderate">Moderate</option><option value="active">Active</option><option value="explorer">Explorer</option></select></div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">Avatar</label>
              <div className="flex flex-wrap gap-2">{AVATARS.map((av) => <button type="button" key={av} onClick={() => setAvatarId(av)} className={`rounded-2xl p-1 ${avatarId === av ? 'ring-2 ring-indigo-500' : 'opacity-70'}`}><AvatarBadge avatarId={av} size={42} /></button>)}</div>
            </div>
            <button type="submit" className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white hover:bg-indigo-700">{t(lang, 'save')}</button>
          </form>
        )}
      </div>

      {unlockedOutfits.length > 0 && (
        <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-2 text-sm font-extrabold text-slate-900 dark:text-white">Unlocked Avatar Outfits</h2>
          <div className="flex flex-wrap gap-2">
            {unlockedOutfits.map((outfit) => (
              <button key={outfit.id} onClick={() => updateUserProfile({ equippedOutfit: outfit.title })} className={`rounded-xl px-3 py-1.5 text-xs font-bold ${state.user.equippedOutfit === outfit.title ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}>{outfit.title}</button>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <button onClick={() => navigate('settings')} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm transition hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900"><Settings className="h-5 w-5 text-indigo-500" /><div><div className="text-sm font-extrabold text-slate-900 dark:text-white">{t(lang, 'settings')}</div><div className="text-xs text-slate-500">Theme, language, notifications & data</div></div></button>
        <button onClick={() => navigate('accessibility')} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm transition hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900"><Accessibility className="h-5 w-5 text-emerald-500" /><div><div className="text-sm font-extrabold text-slate-900 dark:text-white">{t(lang, 'accessibility')}</div><div className="text-xs text-slate-500">Font size, voice guidance, simple mode</div></div></button>
        <button onClick={() => navigate('story')} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm transition hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900"><BookOpen className="h-5 w-5 text-pink-500" /><div><div className="text-sm font-extrabold text-slate-900 dark:text-white">{t(lang, 'walkingStory')}</div><div className="text-xs text-slate-500">View & share your monthly report</div></div></button>
        <button onClick={() => navigate('ai')} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm transition hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900"><MessageCircle className="h-5 w-5 text-purple-500" /><div><div className="text-sm font-extrabold text-slate-900 dark:text-white">{t(lang, 'aiCompanion')}</div><div className="text-xs text-slate-500">Chat with Astra</div></div></button>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 flex items-center gap-2 font-display text-base font-extrabold text-slate-900 dark:text-white"><Award className="h-5 w-5 text-amber-500" /> All Achievements</h2>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {state.achievements.map((a) => (
            <div key={a.id} className={`rounded-2xl p-3.5 ${a.unlocked ? 'bg-amber-50/70 dark:bg-amber-950/30' : 'bg-slate-50 opacity-60 dark:bg-slate-800/50'}`}>
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">{a.unlocked ? '🏅' : '🔒'} {a.title}</div>
              <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{a.description}</div>
            </div>
          ))}
        </div>
      </div>

      <button onClick={logout} className="flex w-full items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 py-3 text-xs font-extrabold text-rose-600 transition hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"><LogOut className="h-4 w-4" /> {t(lang, 'logout')}</button>
    </div>
  );
};