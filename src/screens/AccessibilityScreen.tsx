import React from 'react';
import { ArrowLeft, Eye, Sliders, Type, Volume2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FontScale } from '../types/stepverse';
import { speakText } from '../services/voiceGuidance';

export const AccessibilityScreen: React.FC = () => {
  const { state, updateAccessibility, navigate } = useApp();
  const acc = state.accessibility;
  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('profile')} className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"><ArrowLeft className="h-4 w-4" /> Profile</button>
        <h1 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">Accessibility Settings</h1>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 flex items-center gap-2 font-display text-sm font-extrabold text-slate-900 dark:text-white"><Type className="h-4 w-4 text-indigo-500" /> Text Size</h2>
        <div className="grid grid-cols-3 gap-2">
          {[{ id: 'standard' as FontScale, label: 'Standard' }, { id: 'large' as FontScale, label: 'Large' }, { id: 'xlarge' as FontScale, label: 'Extra Large' }].map((sz) => (
            <button key={sz.id} onClick={() => updateAccessibility({ fontScale: sz.id })} className={`rounded-2xl border py-2.5 text-xs font-bold ${acc.fontScale === sz.id ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-200' : 'border-slate-200 dark:border-slate-700'}`}>{sz.label}</button>
          ))}
        </div>
      </div>

      <div className="space-y-3 rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-2 flex items-center gap-2 font-display text-sm font-extrabold text-slate-900 dark:text-white"><Sliders className="h-4 w-4 text-emerald-500" /> Inclusive Controls</h2>
        {[
          { key: 'largeButtons' as const, title: 'Large Navigation & Tap Targets', desc: 'Makes primary navigation buttons easier to see and tap.' },
          { key: 'highContrast' as const, title: 'High Contrast Mode', desc: 'Boosts visual separation for clearer readability.' },
          { key: 'reducedMotion' as const, title: 'Reduced Motion', desc: 'Minimizes bouncing pets, confetti, and animated transitions.' },
          { key: 'simpleMode' as const, title: 'Simple Navigation Mode', desc: 'Shows essential step tracking and world shortcuts without clutter.' },
          { key: 'voiceGuidance' as const, title: 'Voice Guidance', desc: 'Speaks milestones and lets you hear daily stats aloud.' },
          { key: 'screenReaderHints' as const, title: 'Screen Reader Live Announcements', desc: 'Adds ARIA live status updates for assistive technologies.' },
        ].map((item) => (
          <label key={item.key} className="flex items-start justify-between gap-4 rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
            <div><div className="text-xs font-extrabold text-slate-900 dark:text-white">{item.title}</div><div className="text-[11px] text-slate-500 dark:text-slate-400">{item.desc}</div></div>
            <input type="checkbox" checked={acc[item.key]} onChange={(e) => updateAccessibility({ [item.key]: e.target.checked })} className="mt-0.5 h-5 w-5 accent-indigo-600" />
          </label>
        ))}
        <div className="pt-2">
          <button onClick={() => speakText(`Hello ${state.user.name}. You have completed ${state.todaySteps.steps} steps today toward your goal of ${state.user.dailyStepGoal}.`, true, state.user.language)} className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"><Volume2 className="h-4 w-4" /> Test Voice Guidance</button>
          <p className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-500"><Eye className="h-3.5 w-3.5" /> Designed for children, adults, and senior citizens alike.</p>
        </div>
      </div>
    </div>
  );
};