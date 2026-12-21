import React from 'react';
import { Compass, Footprints, Home, User, Users, Volume2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NavTab, ScreenId } from '../types/stepverse';
import { t } from '../data/i18n';
import { StepverseLogo } from './StepverseLogo';
import { speakText } from '../services/voiceGuidance';

export function screenToTab(screen: ScreenId): NavTab {
  if (screen === 'steps' || screen === 'history') return 'steps';
  if (screen === 'world' || screen === 'world-explore' || screen === 'pets' || screen === 'passport') return 'explore';
  if (screen === 'community' || screen === 'family') return 'community';
  if (screen === 'profile' || screen === 'settings' || screen === 'accessibility') return 'profile';
  return 'home';
}

export const TopStatusHeader: React.FC = () => {
  const { state, navigate } = useApp();
  const lang = state.user.language;
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2.5">
        <button onClick={() => navigate('home')} className="flex items-center gap-2 text-left focus:outline-none" aria-label="Go to Home Dashboard">
          <StepverseLogo size={36} showWordmark />
        </button>
        <div className="flex items-center gap-2">
          {state.accessibility.voiceGuidance && (
            <button
              onClick={() => speakText(`${t(lang, 'hello')} ${state.user.name}. ${state.todaySteps.steps} ${t(lang, 'stepsToday')}.`, true, lang)}
              className="rounded-xl bg-indigo-50 p-2 text-indigo-600 transition hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300"
              title="Read current progress aloud"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={() => navigate('rewards')}
            className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700 ring-1 ring-amber-200/70 transition hover:scale-105 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-800"
          >
            <span>🪙</span>
            <span>{state.user.coins.toLocaleString()}</span>
          </button>
          <div className="hidden rounded-full bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-700 ring-1 ring-purple-200/70 dark:bg-purple-950/50 dark:text-purple-300 dark:ring-purple-800 sm:block">
            Lv.{state.user.level}
          </div>
        </div>
      </div>
      {state.sensorMode === 'demo' && (
        <div className="border-t border-sky-100 bg-sky-50/90 px-4 py-1 text-center text-[11px] font-medium text-sky-800 dark:border-sky-900/60 dark:bg-sky-950/60 dark:text-sky-200">
          🧪 {t(lang, 'demoBanner')}
        </div>
      )}
    </header>
  );
};

export const BottomNavBar: React.FC = () => {
  const { state, navigate } = useApp();
  const activeTab = screenToTab(state.currentScreen);
  const lang = state.user.language;
  const large = state.accessibility.largeButtons;
  const items: { tab: NavTab; screen: ScreenId; label: string; icon: React.ReactNode }[] = [
    { tab: 'home', screen: 'home', label: t(lang, 'navHome'), icon: <Home className="h-5 w-5" /> },
    { tab: 'steps', screen: 'steps', label: t(lang, 'navSteps'), icon: <Footprints className="h-5 w-5" /> },
    { tab: 'explore', screen: 'world', label: t(lang, 'navExplore'), icon: <Compass className="h-5 w-5" /> },
    { tab: 'community', screen: 'community', label: t(lang, 'navCommunity'), icon: <Users className="h-5 w-5" /> },
    { tab: 'profile', screen: 'profile', label: t(lang, 'navProfile'), icon: <User className="h-5 w-5" /> },
  ];
  return (
    <nav aria-label="Primary Navigation" className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200/80 bg-white/95 pb-2 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-2xl items-center justify-around px-2 py-1.5">
        {items.map((item) => {
          const isActive = activeTab === item.tab;
          return (
            <button
              key={item.tab}
              onClick={() => navigate(item.screen)}
              className={`flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl transition-all ${large ? 'py-2.5 text-xs' : 'py-1.5 text-[11px]'} font-bold ${
                isActive ? 'bg-gradient-to-b from-indigo-50 to-purple-50 text-indigo-600 shadow-sm dark:from-indigo-950/70 dark:to-purple-950/70 dark:text-indigo-300' : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};