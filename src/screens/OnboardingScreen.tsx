import React, { useState } from 'react';
import { Accessibility, Bell, ChevronLeft, ChevronRight, Globe, HeartHandshake, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ActivityLevel, AgeGroup, LanguageCode } from '../types/stepverse';
import { getRecommendedGoal } from '../data/seedData';
import { StepverseLogo } from '../components/StepverseLogo';

export const OnboardingScreen: React.FC = () => {
  const { completeOnboarding, navigate } = useApp();
  const [step, setStep] = useState(0);
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('adult');
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>('moderate');
  const [dailyGoal, setDailyGoal] = useState<number>(8000);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [largeButtons, setLargeButtons] = useState(false);
  const [voiceGuidance, setVoiceGuidance] = useState(false);

  const handleAgeOrActivity = (nextAge: AgeGroup, nextActivity: ActivityLevel) => {
    setAgeGroup(nextAge);
    setActivityLevel(nextActivity);
    setDailyGoal(getRecommendedGoal(nextAge, nextActivity));
    if (nextAge === 'senior') setLargeButtons(true);
  };

  const finishOnboarding = () => {
    completeOnboarding(
      { language, ageGroup, activityLevel, dailyStepGoal: dailyGoal, parentManaged: ageGroup === 'child' },
      { largeButtons, voiceGuidance },
      { dailyReminder }
    );
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-sky-50 via-purple-50 to-pink-50 px-4 py-8 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      <div className="w-full max-w-xl rounded-3xl border border-white/80 bg-white/90 p-6 shadow-soft backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <StepverseLogo size={40} showWordmark />
          <div className="flex gap-1.5">
            {[0, 1, 2, 3].map((dot) => (
              <span key={dot} className={`h-2 rounded-full transition-all ${step === dot ? 'w-7 bg-indigo-500' : 'w-2 bg-slate-200 dark:bg-slate-700'}`} />
            ))}
          </div>
        </div>

        {step === 0 && (
          <div className="space-y-5 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-100 to-purple-100 text-4xl dark:from-indigo-950 dark:to-purple-950">🌍</div>
            <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Every Step Grows a Living World</h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Turn daily walks into forests, cozy cottages, virtual pets, passport stamps, and shared family journeys. No punishment for missed days — only gentle celebration.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2 text-left text-xs">
              <div className="rounded-2xl bg-emerald-50 p-3 dark:bg-emerald-950/40"><p className="font-bold text-emerald-700 dark:text-emerald-300">🌲 6 Worlds</p><p className="mt-1 text-slate-600 dark:text-slate-400">Build at your pace</p></div>
              <div className="rounded-2xl bg-purple-50 p-3 dark:bg-purple-950/40"><p className="font-bold text-purple-700 dark:text-purple-300">🐾 Cute Pets</p><p className="mt-1 text-slate-600 dark:text-slate-400">Hatch eggs & evolve</p></div>
              <div className="rounded-2xl bg-sky-50 p-3 dark:bg-sky-950/40"><p className="font-bold text-sky-700 dark:text-sky-300">✈️ 7 Countries</p><p className="mt-1 text-slate-600 dark:text-slate-400">Collect travel stamps</p></div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200"><Globe className="h-4 w-4 text-indigo-500" /> Preferred Language</label>
              <div className="grid grid-cols-3 gap-2">
                {[{ id: 'en' as const, label: 'English' }, { id: 'hi' as const, label: 'हिन्दी (Hindi)' }, { id: 'gu' as const, label: 'ગુજરાતી (Gujarati)' }].map((l) => (
                  <button key={l.id} onClick={() => setLanguage(l.id)} className={`rounded-2xl border px-3 py-3 text-xs font-bold transition ${language === l.id ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-200' : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'}`}>{l.label}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200"><HeartHandshake className="h-4 w-4 text-pink-500" /> Select Age Group</label>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { id: 'child' as const, title: 'Child (Under 13)', desc: 'Parent-managed & privacy-shielded' },
                  { id: 'teen' as const, title: 'Teenager (13–17)', desc: 'Balanced quests & friends' },
                  { id: 'adult' as const, title: 'Adult (18–59)', desc: 'Custom fitness & exploration' },
                  { id: 'senior' as const, title: 'Senior Citizen (60+)', desc: 'Gentle goals & larger controls' },
                ].map((a) => (
                  <button key={a.id} onClick={() => handleAgeOrActivity(a.id, activityLevel)} className={`rounded-2xl border p-3 text-left transition ${ageGroup === a.id ? 'border-indigo-500 bg-indigo-50/90 dark:bg-indigo-950/70' : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'}`}>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{a.title}</div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{a.desc}</div>
                  </button>
                ))}
              </div>
              {ageGroup === 'child' && (
                <p className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
                  🛡️ Child Protection Active: Parent-managed account mode disables public leaderboards and protects personal activity privacy.
                </p>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200"><Sparkles className="h-4 w-4 text-emerald-500" /> Activity Comfort Level</label>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { id: 'gentle' as const, label: 'Gentle Stroller', sub: 'Easy, stress-free daily steps' },
                  { id: 'moderate' as const, label: 'Steady Walker', sub: 'Balanced everyday rhythm' },
                  { id: 'active' as const, label: 'Active Mover', sub: 'Energized daily journeys' },
                  { id: 'explorer' as const, label: 'Trail Explorer', sub: 'High adventure challenges' },
                ].map((lvl) => (
                  <button key={lvl.id} onClick={() => handleAgeOrActivity(ageGroup, lvl.id)} className={`rounded-2xl border p-3 text-left transition ${activityLevel === lvl.id ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60' : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700'}`}>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{lvl.label}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">{lvl.sub}</div>
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">Personal Daily Step Goal</span>
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-extrabold text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200">{dailyGoal.toLocaleString()} steps</span>
              </div>
              <input type="range" min={2000} max={15000} step={500} value={dailyGoal} onChange={(e) => setDailyGoal(Number(e.target.value))} className="mt-3 w-full accent-indigo-600" />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">Notifications & Accessibility</h3>
            <label className="flex items-center justify-between rounded-2xl border border-slate-200 p-4 dark:border-slate-700">
              <div className="flex items-center gap-3"><Bell className="h-5 w-5 text-indigo-500" /><div><div className="text-sm font-bold text-slate-900 dark:text-white">Gentle Daily Reminders</div><div className="text-xs text-slate-500">Friendly nudges when your pet misses you</div></div></div>
              <input type="checkbox" checked={dailyReminder} onChange={(e) => setDailyReminder(e.target.checked)} className="h-5 w-5 accent-indigo-600" />
            </label>
            <label className="flex items-center justify-between rounded-2xl border border-slate-200 p-4 dark:border-slate-700">
              <div className="flex items-center gap-3"><Accessibility className="h-5 w-5 text-emerald-500" /><div><div className="text-sm font-bold text-slate-900 dark:text-white">Large Buttons & Easy Tap</div><div className="text-xs text-slate-500">Recommended for seniors or quick one-hand use</div></div></div>
              <input type="checkbox" checked={largeButtons} onChange={(e) => setLargeButtons(e.target.checked)} className="h-5 w-5 accent-indigo-600" />
            </label>
            <label className="flex items-center justify-between rounded-2xl border border-slate-200 p-4 dark:border-slate-700">
              <div className="flex items-center gap-3"><Sparkles className="h-5 w-5 text-pink-500" /><div><div className="text-sm font-bold text-slate-900 dark:text-white">Voice Guidance</div><div className="text-xs text-slate-500">Read step progress and milestones aloud</div></div></div>
              <input type="checkbox" checked={voiceGuidance} onChange={(e) => setVoiceGuidance(e.target.checked)} className="h-5 w-5 accent-indigo-600" />
            </label>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between gap-3">
          {step > 0 ? (
            <button onClick={() => setStep((s) => s - 1)} className="inline-flex items-center gap-1 rounded-2xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
              <ChevronLeft className="h-4 w-4" /> Back
            </button>
          ) : (
            <button onClick={() => navigate('login')} className="text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-300">Already have an account? Sign In</button>
          )}
          {step < 3 ? (
            <button onClick={() => setStep((s) => s + 1)} className="inline-flex items-center gap-1.5 rounded-2xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white shadow-soft hover:bg-indigo-700">
              Continue <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button onClick={finishOnboarding} className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-2.5 text-sm font-bold text-white shadow-soft hover:opacity-95">
              Create My Profile <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};