import React, { useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { StepverseLogo } from '../components/StepverseLogo';
import { useApp } from '../context/AppContext';

export const SplashScreen: React.FC = () => {
  const { state, navigate } = useApp();
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (state.isAuthenticated) navigate('home');
      else if (state.hasCompletedOnboarding) navigate('login');
      else navigate('onboarding');
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [state.isAuthenticated, state.hasCompletedOnboarding, navigate]);

  const handleContinue = () => {
    if (state.isAuthenticated) navigate('home');
    else if (state.hasCompletedOnboarding) navigate('login');
    else navigate('onboarding');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-sky-50 via-purple-50 to-emerald-50 px-6 text-center dark:from-slate-950 dark:via-indigo-950/60 dark:to-slate-900">
      <div className="animate-float-slow mb-6 rounded-3xl bg-white/80 p-8 shadow-glow backdrop-blur-md dark:bg-slate-900/80">
        <StepverseLogo size={104} />
      </div>
      <h1 className="font-display text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl">
        STEP<span className="text-indigo-500 dark:text-indigo-300">VERSE</span>
      </h1>
      <p className="mt-3 text-lg font-medium text-slate-600 dark:text-slate-300">Your world moves when you do.</p>
      <div className="mt-8 flex items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-xs font-semibold text-indigo-600 shadow-sm dark:bg-slate-800/80 dark:text-indigo-300">
        <Sparkles className="h-4 w-4 animate-pulse" />
        <span>Preparing your living universe...</span>
      </div>
      <button onClick={handleContinue} className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-indigo-700">
        <span>Enter STEPVERSE</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
};