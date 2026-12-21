import React, { useEffect } from 'react';
import { Sparkles, X } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { BottomNavBar, TopStatusHeader } from './components/Navigation';
import { ConfettiOverlay } from './components/Illustrations';
import { SplashScreen } from './screens/SplashScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { LoginScreen, RegisterScreen } from './screens/AuthScreens';
import { HomeDashboardScreen } from './screens/HomeDashboardScreen';
import { StepTrackingScreen } from './screens/StepTrackingScreen';
import { ActivityHistoryScreen } from './screens/ActivityHistoryScreen';
import { LivingWorldScreen } from './screens/LivingWorldScreen';
import { WorldExplorationScreen } from './screens/WorldExplorationScreen';
import { PetCentreScreen } from './screens/PetCentreScreen';
import { RewardsScreen } from './screens/RewardsScreen';
import { TravelPassportScreen } from './screens/TravelPassportScreen';
import { MissionsScreen } from './screens/MissionsScreen';
import { CommunityScreen } from './screens/CommunityScreen';
import { FamilyChallengesScreen } from './screens/FamilyChallengesScreen';
import { AICompanionScreen } from './screens/AICompanionScreen';
import { MonthlyStoryScreen } from './screens/MonthlyStoryScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { AccessibilityScreen } from './screens/AccessibilityScreen';

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): { hasError: boolean } { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-6 text-center">
          <h1 className="font-display text-2xl font-extrabold text-slate-900">Something wandered off trail</h1>
          <button onClick={() => window.location.reload()} className="mt-4 rounded-2xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white">Reload App</button>
        </div>
      );
    }
    return this.props.children;
  }
}

const StepverseShell: React.FC = () => {
  const { state, floatingRewards, toastMessage, showGoalConfetti, activeUnlockCelebration, dismissUnlockCelebration } = useApp();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', state.theme === 'dark');
    root.classList.toggle('sv-font-lg', state.accessibility.fontScale === 'large');
    root.classList.toggle('sv-font-xl', state.accessibility.fontScale === 'xlarge');
    root.classList.toggle('sv-reduced-motion', state.accessibility.reducedMotion);
    root.classList.toggle('sv-high-contrast', state.accessibility.highContrast);
  }, [state.theme, state.accessibility]);

  const isAuthFlow = state.currentScreen === 'splash' || state.currentScreen === 'onboarding' || state.currentScreen === 'login' || state.currentScreen === 'register';

  const renderScreen = () => {
    switch (state.currentScreen) {
      case 'splash': return <SplashScreen />;
      case 'onboarding': return <OnboardingScreen />;
      case 'login': return <LoginScreen />;
      case 'register': return <RegisterScreen />;
      case 'home': return <HomeDashboardScreen />;
      case 'steps': return <StepTrackingScreen />;
      case 'history': return <ActivityHistoryScreen />;
      case 'world': return <LivingWorldScreen />;
      case 'world-explore': return <WorldExplorationScreen />;
      case 'pets': return <PetCentreScreen />;
      case 'rewards': return <RewardsScreen />;
      case 'passport': return <TravelPassportScreen />;
      case 'missions': return <MissionsScreen />;
      case 'community': return <CommunityScreen />;
      case 'family': return <FamilyChallengesScreen />;
      case 'ai': return <AICompanionScreen />;
      case 'story': return <MonthlyStoryScreen />;
      case 'profile': return <ProfileScreen />;
      case 'settings': return <SettingsScreen />;
      case 'accessibility': return <AccessibilityScreen />;
      default: return <HomeDashboardScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-sv-cream text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <ConfettiOverlay active={showGoalConfetti && !state.accessibility.reducedMotion} />
      <div className="pointer-events-none fixed right-6 top-20 z-50 flex flex-col items-end gap-2">
        {floatingRewards.map((item) => (
          <div key={item.id} className="animate-float-reward rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 px-4 py-1.5 text-xs font-extrabold text-white shadow-glow">{item.label}</div>
        ))}
      </div>
      {toastMessage && (
        <div role="status" aria-live={state.accessibility.screenReaderHints ? 'polite' : 'off'} className="fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-2xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-lg dark:bg-white dark:text-slate-900">
          {toastMessage}
        </div>
      )}
      {activeUnlockCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-glow dark:bg-slate-900">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-300"><Sparkles className="h-7 w-7" /></div>
            <h2 className="mt-4 font-display text-xl font-black text-slate-900 dark:text-white">{activeUnlockCelebration.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{activeUnlockCelebration.subtitle}</p>
            <button onClick={dismissUnlockCelebration} className="mt-5 inline-flex items-center gap-1.5 rounded-2xl bg-indigo-600 px-6 py-2.5 text-xs font-extrabold text-white hover:bg-indigo-700"><X className="h-4 w-4" /> Awesome!</button>
          </div>
        </div>
      )}
      {isAuthFlow ? renderScreen() : (<><TopStatusHeader /><main className="mx-auto max-w-4xl px-4 pb-24 pt-5">{renderScreen()}</main><BottomNavBar /></>)}
    </div>
  );
};

export function App() {
  return (<ErrorBoundary><AppProvider><StepverseShell /></AppProvider></ErrorBoundary>);
}
export default App;