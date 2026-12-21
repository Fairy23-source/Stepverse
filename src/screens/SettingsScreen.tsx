import React from 'react';
import { ArrowLeft, Bell, Globe, Moon, RefreshCw, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LanguageCode } from '../types/stepverse';

export const SettingsScreen: React.FC = () => {
  const { state, setTheme, updateUserProfile, updateNotifications, resetDemoProgress, navigate } = useApp();
  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('profile')} className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"><ArrowLeft className="h-4 w-4" /> Profile</button>
        <h1 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">Settings</h1>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 font-display text-sm font-extrabold text-slate-900 dark:text-white">Appearance</h2>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => setTheme('light')} className={`flex items-center justify-center gap-2 rounded-2xl border py-3 text-xs font-bold ${state.theme === 'light' ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-slate-200 dark:border-slate-700'}`}><Sun className="h-4 w-4" /> Light Mode</button>
          <button onClick={() => setTheme('dark')} className={`flex items-center justify-center gap-2 rounded-2xl border py-3 text-xs font-bold ${state.theme === 'dark' ? 'border-indigo-500 bg-indigo-950 text-indigo-200' : 'border-slate-200 dark:border-slate-700'}`}><Moon className="h-4 w-4" /> Dark Mode</button>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 flex items-center gap-2 font-display text-sm font-extrabold text-slate-900 dark:text-white"><Globe className="h-4 w-4 text-sky-500" /> Language Preference</h2>
        <div className="grid grid-cols-3 gap-2">
          {[{ code: 'en' as LanguageCode, label: 'English' }, { code: 'hi' as LanguageCode, label: 'हिन्दी' }, { code: 'gu' as LanguageCode, label: 'ગુજરાતી' }].map((item) => (
            <button key={item.code} onClick={() => updateUserProfile({ language: item.code })} className={`rounded-2xl border py-2.5 text-xs font-bold ${state.user.language === item.code ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-200' : 'border-slate-200 dark:border-slate-700'}`}>{item.label}</button>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 flex items-center gap-2 font-display text-sm font-extrabold text-slate-900 dark:text-white"><Bell className="h-4 w-4 text-amber-500" /> Notification Preferences</h2>
        <div className="space-y-3">
          {[
            { key: 'dailyReminder' as const, label: 'Daily Gentle Walk Reminder' },
            { key: 'missionAlerts' as const, label: 'Mission & Reward Alerts' },
            { key: 'petCareAlerts' as const, label: 'Virtual Pet Happiness Nudges' },
            { key: 'familyCheers' as const, label: 'Family Cheers & Group Milestones' },
          ].map((n) => (
            <label key={n.key} className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
              <span>{n.label}</span>
              <input type="checkbox" checked={state.notifications[n.key]} onChange={(e) => updateNotifications({ [n.key]: e.target.checked })} className="h-4 w-4 accent-indigo-600" />
            </label>
          ))}
        </div>
      </div>

      <button onClick={resetDemoProgress} className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-3 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"><RefreshCw className="h-4 w-4" /> Reset Prototype Demo Data</button>
    </div>
  );
};