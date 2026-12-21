import React, { useEffect, useState } from 'react';
import { Activity, Footprints, History, Pause, Play, ShieldCheck, Smartphone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrowserDemoStepProvider, HealthConnectAdapter, HealthKitAdapter, StepPermissionStatus } from '../services/stepTrackingService';

export const StepTrackingScreen: React.FC = () => {
  const { state, addSteps, toggleAutoWalk, updateDailyGoal, navigate, setSensorMode, notify } = useApp();
  const [customSteps, setCustomSteps] = useState(250);
  const [permissionReport, setPermissionReport] = useState<StepPermissionStatus | null>(null);
  const [motionListening, setMotionListening] = useState(false);
  const progress = Math.min(100, Math.round((state.todaySteps.steps / state.user.dailyStepGoal) * 100));

  useEffect(() => {
    if (!motionListening || typeof window === 'undefined' || !('DeviceMotionEvent' in window)) return;
    let lastMagnitude = 0;
    const onMotion = (ev: DeviceMotionEvent) => {
      const acc = ev.accelerationIncludingGravity;
      if (!acc) return;
      const mag = Math.sqrt((acc.x ?? 0) ** 2 + (acc.y ?? 0) ** 2 + (acc.z ?? 0) ** 2);
      if (Math.abs(mag - lastMagnitude) > 4.2) addSteps(1, 'motion_sensor');
      lastMagnitude = mag;
    };
    window.addEventListener('devicemotion', onMotion);
    return () => window.removeEventListener('devicemotion', onMotion);
  }, [motionListening, addSteps]);

  const checkProvider = async (providerType: 'demo' | 'health_connect' | 'healthkit') => {
    const adapter = providerType === 'health_connect' ? new HealthConnectAdapter() : providerType === 'healthkit' ? new HealthKitAdapter() : new BrowserDemoStepProvider();
    const status = await adapter.requestPermission();
    setPermissionReport(status);
    setSensorMode(status.granted ? providerType : 'demo');
    notify(status.message);
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Step Tracking Console</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Real-time goal progress, duplicate-step protection & native sensor bridges</p>
        </div>
        <button onClick={() => navigate('history')} className="inline-flex items-center gap-2 rounded-2xl bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-200">
          <History className="h-4 w-4" /> Activity History
        </button>
      </div>

      <div className="rounded-3xl border border-sky-200 bg-sky-50/90 p-4 dark:border-sky-800 dark:bg-sky-950/40">
        <div className="flex items-start gap-3">
          <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-sky-300" />
          <div className="text-xs text-sky-900 dark:text-sky-100">
            <strong>Interactive Demo Mode (Browser): </strong>Simulated buttons let you test step goals, duplicate-step deduplication, Living World unlocks, and pet evolution. Native adapters for <strong>Android Health Connect</strong> & <strong>Apple HealthKit</strong> are wired below.
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-500">Today&apos;s Total</span>
            <div className="mt-1 font-display text-4xl font-black text-slate-900 dark:text-white">
              {state.todaySteps.steps.toLocaleString()} <span className="text-base font-bold text-slate-400">steps</span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {state.todaySteps.distanceKm} km • {state.todaySteps.calories} kcal • {state.todaySteps.activeMinutes} mins active
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{progress}%</div>
            <div className="text-xs text-slate-500">of {state.user.dailyStepGoal.toLocaleString()} goal</div>
          </div>
        </div>

        <div className="mt-4 h-3.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div style={{ width: `${progress}%` }} className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-500 to-emerald-400 transition-all duration-500" />
        </div>

        <div className="mt-6">
          <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Interactive Demo Controls (Simulated)</div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <button onClick={() => addSteps(50, 'demo')} className="rounded-2xl bg-sky-50 px-3 py-3 text-xs font-extrabold text-sky-700 hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-200">🚶 +50 Stroll</button>
            <button onClick={() => addSteps(250, 'demo')} className="rounded-2xl bg-indigo-50 px-3 py-3 text-xs font-extrabold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-200">🏃 +250 Brisk Walk</button>
            <button onClick={() => addSteps(1000, 'demo')} className="rounded-2xl bg-emerald-50 px-3 py-3 text-xs font-extrabold text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-200">🥾 +1,000 Trail Hike</button>
            <button onClick={toggleAutoWalk} className={`flex items-center justify-center gap-1.5 rounded-2xl px-3 py-3 text-xs font-extrabold text-white transition ${state.autoWalkActive ? 'bg-rose-500 hover:bg-rose-600' : 'bg-purple-600 hover:bg-purple-700'}`}>
              {state.autoWalkActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {state.autoWalkActive ? 'Stop Auto-Walk' : 'Auto-Walk Demo'}
            </button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <input type="number" min={10} max={10000} value={customSteps} onChange={(e) => setCustomSteps(Math.max(1, Number(e.target.value)))} className="w-28 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
            <button onClick={() => addSteps(customSteps, 'demo')} className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white dark:bg-white dark:text-slate-900">
              <Footprints className="h-3.5 w-3.5" /> Log Custom Demo Steps
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-extrabold text-slate-900 dark:text-white">Adjust Personal Daily Goal</h2>
          <span className="text-sm font-extrabold text-indigo-600 dark:text-indigo-300">{state.user.dailyStepGoal.toLocaleString()} steps</span>
        </div>
        <input type="range" min={2000} max={16000} step={500} value={state.user.dailyStepGoal} onChange={(e) => updateDailyGoal(Number(e.target.value))} className="mt-3 w-full accent-indigo-600" />
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-slate-900 dark:text-white">
          <ShieldCheck className="h-5 w-5 text-emerald-500" /> Native Sensor & Health Integrations
        </h2>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
          <button onClick={() => checkProvider('health_connect')} className="rounded-2xl border border-slate-200 p-3 text-left transition hover:border-emerald-400 dark:border-slate-700"><div className="text-xs font-extrabold text-slate-900 dark:text-white">Android Health Connect</div><div className="mt-1 text-[11px] text-slate-500">Check bridge & permissions</div></button>
          <button onClick={() => checkProvider('healthkit')} className="rounded-2xl border border-slate-200 p-3 text-left transition hover:border-sky-400 dark:border-slate-700"><div className="text-xs font-extrabold text-slate-900 dark:text-white">Apple HealthKit (iOS)</div><div className="mt-1 text-[11px] text-slate-500">Check bridge & permissions</div></button>
          <button onClick={() => setMotionListening((v) => !v)} className={`rounded-2xl border p-3 text-left transition ${motionListening ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60' : 'border-slate-200 dark:border-slate-700'}`}>
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white"><Activity className="h-3.5 w-3.5 text-indigo-500" /> Web Motion Sensor</div>
            <div className="mt-1 text-[11px] text-slate-500">{motionListening ? 'Listening for phone motion' : 'Tap to test accelerometer'}</div>
          </button>
        </div>
        {permissionReport && <div className="mt-3 rounded-2xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-200"><strong>{permissionReport.platform}:</strong> {permissionReport.message}</div>}
      </div>
    </div>
  );
};