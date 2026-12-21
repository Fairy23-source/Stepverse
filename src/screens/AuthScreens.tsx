import React, { useState } from 'react';
import { ArrowRight, Shield, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StepverseLogo } from '../components/StepverseLogo';
import { AvatarBadge } from '../components/Illustrations';
import { ActivityLevel, AgeGroup, LanguageCode } from '../types/stepverse';
import { getRecommendedGoal } from '../data/seedData';

const AVATARS = ['astronaut', 'botanist', 'stargazer', 'adventurer', 'ranger'];

export const LoginScreen: React.FC = () => {
  const { login, navigate, state } = useApp();
  const [email, setEmail] = useState(state.user.email);
  const [password, setPassword] = useState('••••••••');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-sky-50 via-purple-50 to-emerald-50 px-4 py-8 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      <div className="w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-7 shadow-soft backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mb-6 text-center">
          <StepverseLogo size={56} />
          <h1 className="mt-3 font-display text-2xl font-extrabold text-slate-900 dark:text-white">Welcome Back, Explorer</h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Your world moves when you do.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Email Address</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
          </div>
          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-indigo-700">
            <span>Sign In</span><ArrowRight className="h-4 w-4" />
          </button>
        </form>
        <button onClick={() => login('demo@stepverse.app', 'Explorer')} className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 py-2.5 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
          <Sparkles className="h-4 w-4" /> Quick Prototype Demo Login
        </button>
        <div className="mt-6 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <button onClick={() => navigate('onboarding')} className="hover:underline">Revisit Onboarding</button>
          <button onClick={() => navigate('register')} className="font-bold text-indigo-600 hover:underline dark:text-indigo-300">Create Account</button>
        </div>
      </div>
    </div>
  );
};

export const RegisterScreen: React.FC = () => {
  const { state, register, navigate } = useApp();
  const [name, setName] = useState(state.user.name || 'Aarav');
  const [email, setEmail] = useState(state.user.email);
  const [avatarId, setAvatarId] = useState(state.user.avatarId);
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(state.user.ageGroup);
  const [guardianName, setGuardianName] = useState('');
  const [language, setLanguage] = useState<LanguageCode>(state.user.language);
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(state.user.activityLevel);
  const [dailyStepGoal, setDailyStepGoal] = useState<number>(state.user.dailyStepGoal);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register({
      name, email, avatarId, ageGroup,
      parentManaged: ageGroup === 'child',
      guardianName: ageGroup === 'child' ? guardianName || 'Parent Guardian' : undefined,
      language, activityLevel, dailyStepGoal,
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-sky-50 via-purple-50 to-pink-50 px-4 py-8 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      <div className="w-full max-w-lg rounded-3xl border border-white/80 bg-white/95 p-6 shadow-soft backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95 sm:p-8">
        <div className="mb-5 flex items-center justify-between">
          <StepverseLogo size={40} showWordmark />
          <button onClick={() => navigate('login')} className="text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-300">Have an account? Sign In</button>
        </div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Begin Your STEPVERSE Journey</h1>
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Explorer Name</label>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
            </div>
          </div>
          <div>
            <label className="mb-2 block text-xs font-bold text-slate-700 dark:text-slate-300">Choose Profile Avatar</label>
            <div className="flex flex-wrap gap-2.5">
              {AVATARS.map((av) => (
                <button type="button" key={av} onClick={() => setAvatarId(av)} className={`rounded-2xl p-1.5 transition ${avatarId === av ? 'ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900' : 'opacity-75 hover:opacity-100'}`}>
                  <AvatarBadge avatarId={av} size={46} />
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Age Group</label>
              <select value={ageGroup} onChange={(e) => { const next = e.target.value as AgeGroup; setAgeGroup(next); setDailyStepGoal(getRecommendedGoal(next, activityLevel)); }} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                <option value="child">Child (Under 13)</option><option value="teen">Teenager</option><option value="adult">Adult</option><option value="senior">Senior Citizen</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Language</label>
              <select value={language} onChange={(e) => setLanguage(e.target.value as LanguageCode)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                <option value="en">English</option><option value="hi">हिन्दी (Hindi)</option><option value="gu">ગુજરાતી (Gujarati)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Activity Level</label>
              <select value={activityLevel} onChange={(e) => { const next = e.target.value as ActivityLevel; setActivityLevel(next); setDailyStepGoal(getRecommendedGoal(ageGroup, next)); }} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                <option value="gentle">Gentle</option><option value="moderate">Moderate</option><option value="active">Active</option><option value="explorer">Explorer</option>
              </select>
            </div>
          </div>
          {ageGroup === 'child' && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 dark:border-amber-800 dark:bg-amber-950/50">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-200"><Shield className="h-4 w-4" /> Parent-Managed Account Safeguard</div>
              <input type="text" value={guardianName} onChange={(e) => setGuardianName(e.target.value)} placeholder="Parent / Guardian Name" className="mt-2 w-full rounded-xl border border-amber-200 bg-white px-3 py-2 text-xs dark:border-amber-700 dark:bg-slate-900 dark:text-white" />
            </div>
          )}
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300"><span>Daily Step Goal</span><span className="text-indigo-600 dark:text-indigo-300">{dailyStepGoal.toLocaleString()} steps</span></div>
            <input type="range" min={2000} max={15000} step={500} value={dailyStepGoal} onChange={(e) => setDailyStepGoal(Number(e.target.value))} className="mt-1.5 w-full accent-indigo-600" />
          </div>
          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 py-3 text-sm font-bold text-white shadow-soft transition hover:opacity-95">
            <span>Start Exploring STEPVERSE</span><ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};