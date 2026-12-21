import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  AccessibilitySettings,
  ActivityLevel,
  AgeGroup,
  AppState,
  FloatingReward,
  LanguageCode,
  NotificationSettings,
  RewardItem,
  ScreenId,
  ThemeMode,
  UserProfile,
} from '../types/stepverse';
import { buildAdaptiveMissions, getRecommendedGoal, getTodayISO, INITIAL_STATE } from '../data/seedData';
import { calculateMetricsFromSteps, StepDeduplicator } from '../services/stepTrackingService';
import { generateCompanionReply } from '../services/aiCompanionService';
import { speakText } from '../services/voiceGuidance';

const STORAGE_KEY = 'stepverse_app_state_v1';

interface RegisterPayload {
  name: string;
  email: string;
  avatarId: string;
  ageGroup: AgeGroup;
  parentManaged: boolean;
  guardianName?: string;
  language: LanguageCode;
  activityLevel: ActivityLevel;
  dailyStepGoal: number;
}

interface AppContextValue {
  state: AppState;
  floatingRewards: FloatingReward[];
  toastMessage: string | null;
  showGoalConfetti: boolean;
  activeUnlockCelebration: { title: string; subtitle: string } | null;
  dismissUnlockCelebration: () => void;
  navigate: (screen: ScreenId, options?: { worldId?: string; petId?: string }) => void;
  completeOnboarding: (partial: Partial<UserProfile>, accessibility?: Partial<AccessibilitySettings>, notifications?: Partial<NotificationSettings>) => void;
  login: (email: string, name?: string) => void;
  register: (payload: RegisterPayload) => void;
  logout: () => void;
  addSteps: (rawSteps: number, sourceLabel?: 'demo' | 'motion_sensor') => void;
  toggleAutoWalk: () => void;
  setSensorMode: (mode: AppState['sensorMode']) => void;
  updateDailyGoal: (goal: number) => void;
  unlockWorld: (worldId: string) => boolean;
  unlockWorldElement: (worldId: string, elementId: string) => boolean;
  selectPet: (petId: string) => void;
  feedPet: (petId: string) => void;
  renamePet: (petId: string, name: string) => void;
  equipPetAccessory: (petId: string, accessory: string) => void;
  openMysteryChest: (tier: 'bronze' | 'silver' | 'cosmic') => { reward?: RewardItem; coins: number; xp: number } | null;
  claimMission: (missionId: string) => void;
  contributeToDestination: (destId: string, steps: number) => void;
  cheerFriend: (friendId: string) => void;
  addFriendByName: (name: string, isFamily: boolean) => void;
  contributeFamilySteps: (steps: number) => void;
  claimFamilyReward: () => void;
  sendChatMessage: (text: string) => Promise<void>;
  updateUserProfile: (patch: Partial<UserProfile>) => void;
  setTheme: (theme: ThemeMode) => void;
  updateNotifications: (patch: Partial<NotificationSettings>) => void;
  updateAccessibility: (patch: Partial<AccessibilitySettings>) => void;
  resetDemoProgress: () => void;
  notify: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadPersistedState(): AppState {
  if (typeof window === 'undefined') return INITIAL_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as AppState;
    return {
      ...INITIAL_STATE,
      ...parsed,
      currentScreen: 'splash',
      autoWalkActive: false,
      todaySteps:
        parsed.todaySteps?.date === getTodayISO()
          ? parsed.todaySteps
          : { date: getTodayISO(), steps: 0, distanceKm: 0, calories: 0, activeMinutes: 0, source: 'demo' },
    };
  } catch {
    return INITIAL_STATE;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(loadPersistedState);
  const [floatingRewards, setFloatingRewards] = useState<FloatingReward[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showGoalConfetti, setShowGoalConfetti] = useState(false);
  const [activeUnlockCelebration, setActiveUnlockCelebration] = useState<{ title: string; subtitle: string } | null>(null);
  const deduplicatorRef = useRef(new StepDeduplicator(200));
  const goalConfettiShownRef = useRef(state.todaySteps.steps >= state.user.dailyStepGoal);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const notify = useCallback(
    (msg: string) => {
      setToastMessage(msg);
      if (state.accessibility.voiceGuidance) {
        speakText(msg, true, state.user.language);
      }
      window.setTimeout(() => {
        setToastMessage((prev) => (prev === msg ? null : prev));
      }, 3000);
    },
    [state.accessibility.voiceGuidance, state.user.language]
  );

  const pushFloating = useCallback((label: string, tone: FloatingReward['tone']) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setFloatingRewards((prev) => [...prev, { id, label, tone }]);
    window.setTimeout(() => {
      setFloatingRewards((prev) => prev.filter((item) => item.id !== id));
    }, 1850);
  }, []);

  const navigate = useCallback((screen: ScreenId, options?: { worldId?: string; petId?: string }) => {
    setState((prev) => ({
      ...prev,
      currentScreen: screen,
      activeWorldId: options?.worldId ?? prev.activeWorldId,
      activePetId: options?.petId ?? prev.activePetId,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const completeOnboarding = useCallback(
    (
      partial: Partial<UserProfile>,
      accessibility?: Partial<AccessibilitySettings>,
      notifications?: Partial<NotificationSettings>
    ) => {
      setState((prev) => {
        const ageGroup = partial.ageGroup ?? prev.user.ageGroup;
        const activityLevel = partial.activityLevel ?? prev.user.activityLevel;
        const dailyStepGoal = partial.dailyStepGoal ?? getRecommendedGoal(ageGroup, activityLevel);
        return {
          ...prev,
          hasCompletedOnboarding: true,
          currentScreen: prev.isAuthenticated ? 'home' : 'register',
          user: {
            ...prev.user,
            ...partial,
            ageGroup,
            activityLevel,
            dailyStepGoal,
            parentManaged: ageGroup === 'child' ? true : partial.parentManaged ?? false,
          },
          accessibility: { ...prev.accessibility, ...accessibility },
          notifications: { ...prev.notifications, ...notifications },
          missions: buildAdaptiveMissions(dailyStepGoal),
        };
      });
    },
    []
  );

  const login = useCallback((email: string, name?: string) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      hasCompletedOnboarding: true,
      currentScreen: 'home',
      user: {
        ...prev.user,
        email: email.trim() || prev.user.email,
        name: name?.trim() || prev.user.name,
      },
    }));
    notify('Welcome back to STEPVERSE!');
  }, [notify]);

  const register = useCallback((payload: RegisterPayload) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      hasCompletedOnboarding: true,
      currentScreen: 'home',
      user: {
        ...prev.user,
        name: payload.name.trim() || 'Explorer',
        email: payload.email.trim() || 'explorer@stepverse.app',
        avatarId: payload.avatarId,
        ageGroup: payload.ageGroup,
        parentManaged: payload.ageGroup === 'child' ? true : payload.parentManaged,
        guardianName: payload.guardianName,
        language: payload.language,
        activityLevel: payload.activityLevel,
        dailyStepGoal: payload.dailyStepGoal,
      },
      missions: buildAdaptiveMissions(payload.dailyStepGoal),
    }));
    setActiveUnlockCelebration({
      title: 'Welcome, Explorer!',
      subtitle: 'Your Forest Kingdom & Mochi the Cloud Cat are ready to grow with every step.',
    });
  }, []);

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
      autoWalkActive: false,
      currentScreen: 'login',
    }));
  }, []);

  const addSteps = useCallback(
    (rawSteps: number, sourceLabel: 'demo' | 'motion_sensor' = 'demo') => {
      const accepted = deduplicatorRef.current.acceptStepDelta(rawSteps);
      if (accepted <= 0) return;

      setState((prev) => {
        const nextTotal = prev.todaySteps.steps + accepted;
        const metrics = calculateMetricsFromSteps(nextTotal, prev.user.ageGroup);
        const energyGain = Math.max(1, Math.round(accepted * 0.5));
        const xpGain = Math.max(1, Math.round(accepted * 0.08));
        const nextXp = prev.user.xp + xpGain;
        const levelUps = Math.floor(nextXp / 500);
        const newLevel = prev.user.level + levelUps;
        const remXp = nextXp % 500;
        const coinsBonus = levelUps * 50;

        let hatchedPetName: string | null = null;
        const updatedEggs = prev.eggs.map((egg) => {
          if (egg.hatched) return egg;
          const nextProg = Math.min(egg.stepsRequired, egg.stepsProgress + accepted);
          const nowHatched = nextProg >= egg.stepsRequired;
          if (nowHatched) hatchedPetName = egg.targetPetId;
          return { ...egg, stepsProgress: nextProg, hatched: nowHatched };
        });

        const updatedPets = prev.pets.map((pet) => {
          if (pet.id === hatchedPetName) return { ...pet, unlocked: true };
          if (pet.id === prev.activePetId) {
            const totalPetSteps = pet.stepsContributed + accepted;
            const stage: 1 | 2 | 3 = totalPetSteps >= 5000 ? 3 : totalPetSteps >= 2200 ? 2 : 1;
            return { ...pet, stepsContributed: totalPetSteps, stage, happiness: Math.min(100, pet.happiness + 1) };
          }
          return pet;
        });

        let destUnlocked = false;
        const activeDestIdx = prev.destinations.findIndex((d) => !d.completed);
        const updatedDestinations = prev.destinations.map((d, idx) => {
          if (idx !== activeDestIdx) return d;
          const prog = Math.min(d.stepsRequired, d.stepsProgress + accepted);
          const justDone = !d.completed && prog >= d.stepsRequired;
          if (justDone) destUnlocked = true;
          return { ...d, stepsProgress: prog, completed: d.completed || justDone, stampedDate: justDone ? getTodayISO() : d.stampedDate };
        });

        const updatedMissions = prev.missions.map((m) => {
          if (m.category === 'steps' || m.category === 'morning') {
            const val = m.category === 'steps' ? nextTotal : Math.min(m.targetValue, m.currentValue + accepted);
            return { ...m, currentValue: val, completed: val >= m.targetValue };
          }
          if (m.category === 'travel') {
            const val = Math.min(m.targetValue, m.currentValue + accepted);
            return { ...m, currentValue: val, completed: val >= m.targetValue };
          }
          return m;
        });

        const goalCompletedNow = nextTotal >= prev.user.dailyStepGoal;
        if (goalCompletedNow && !goalConfettiShownRef.current) {
          goalConfettiShownRef.current = true;
          setShowGoalConfetti(true);
          window.setTimeout(() => setShowGoalConfetti(false), 3800);
        }

        const updatedAchievements = prev.achievements.map((a) =>
          a.id === 'ach-5' && goalCompletedNow && !a.unlocked ? { ...a, unlocked: true, unlockedDate: getTodayISO() } : a
        );

        if (destUnlocked) {
          setActiveUnlockCelebration({
            title: 'New Passport Stamp Earned!',
            subtitle: 'You completed a virtual destination journey! Check your Travel Passport.',
          });
        }

        return {
          ...prev,
          todaySteps: { date: getTodayISO(), steps: nextTotal, ...metrics, source: sourceLabel },
          user: {
            ...prev.user,
            worldEnergy: prev.user.worldEnergy + energyGain,
            xp: remXp,
            level: newLevel,
            coins: prev.user.coins + coinsBonus + (destUnlocked ? 180 : 0),
            bestDailySteps: Math.max(prev.user.bestDailySteps, nextTotal),
          },
          eggs: updatedEggs,
          pets: updatedPets,
          destinations: updatedDestinations,
          missions: updatedMissions,
          achievements: updatedAchievements,
        };
      });

      pushFloating(`+${accepted} Steps`, 'energy');
    },
    [pushFloating]
  );

  useEffect(() => {
    if (!state.autoWalkActive) return;
    const timer = window.setInterval(() => {
      addSteps(45, 'demo');
    }, 1500);
    return () => window.clearInterval(timer);
  }, [state.autoWalkActive, addSteps]);

  const toggleAutoWalk = useCallback(() => {
    setState((prev) => ({ ...prev, autoWalkActive: !prev.autoWalkActive }));
  }, []);

  const setSensorMode = useCallback((mode: AppState['sensorMode']) => {
    setState((prev) => ({ ...prev, sensorMode: mode }));
  }, []);

  const updateDailyGoal = useCallback(
    (goal: number) => {
      const clamped = Math.max(1500, Math.min(25000, goal));
      setState((prev) => ({
        ...prev,
        user: { ...prev.user, dailyStepGoal: clamped },
        missions: prev.missions.map((m) =>
          m.category === 'steps'
            ? {
                ...m,
                targetValue: clamped,
                description: `Reach your personalized goal of ${clamped.toLocaleString()} steps today.`,
                currentValue: prev.todaySteps.steps,
                completed: prev.todaySteps.steps >= clamped,
              }
            : m
        ),
      }));
      notify(`Daily goal updated to ${clamped.toLocaleString()} steps!`);
    },
    [notify]
  );

  const unlockWorld = useCallback(
    (worldId: string) => {
      let success = false;
      setState((prev) => {
        const target = prev.worlds.find((w) => w.id === worldId);
        if (!target || target.unlocked) return prev;
        const costEnergy = Math.round(target.unlockCostSteps * 0.35);
        if (prev.user.worldEnergy < costEnergy) return prev;
        success = true;
        setActiveUnlockCelebration({ title: `${target.name} Unlocked!`, subtitle: target.subtitle });
        return {
          ...prev,
          activeWorldId: worldId,
          user: { ...prev.user, worldEnergy: prev.user.worldEnergy - costEnergy, xp: prev.user.xp + 120 },
          worlds: prev.worlds.map((w) => (w.id === worldId ? { ...w, unlocked: true } : w)),
        };
      });
      if (!success) notify('Walk more steps to gather enough World Energy!');
      return success;
    },
    [notify]
  );

  const unlockWorldElement = useCallback(
    (worldId: string, elementId: string) => {
      let unlockedNow = false;
      setState((prev) => {
        const world = prev.worlds.find((w) => w.id === worldId);
        const element = world?.elements.find((e) => e.id === elementId);
        if (!world || !element || element.unlocked || prev.user.worldEnergy < element.energyCost) return prev;
        unlockedNow = true;
        const updatedWorlds = prev.worlds.map((w) => {
          if (w.id !== worldId) return w;
          const nextElements = w.elements.map((e) => (e.id === elementId ? { ...e, unlocked: true } : e));
          const unlockedCount = nextElements.filter((e) => e.unlocked).length;
          return { ...w, elements: nextElements, level: Math.max(w.level, unlockedCount), missionDone: unlockedCount === nextElements.length };
        });
        setActiveUnlockCelebration({ title: `Discovered ${element.name}!`, subtitle: element.discoveryFact });
        return {
          ...prev,
          user: { ...prev.user, worldEnergy: prev.user.worldEnergy - element.energyCost, coins: prev.user.coins + 45, xp: prev.user.xp + 90 },
          worlds: updatedWorlds,
        };
      });
      if (!unlockedNow) notify('Need more World Energy! Keep stepping to build.');
      else pushFloating('+45 Coins & +90 XP', 'coins');
      return unlockedNow;
    },
    [notify, pushFloating]
  );

  const selectPet = useCallback((petId: string) => {
    setState((prev) => ({ ...prev, activePetId: petId }));
  }, []);

  const feedPet = useCallback(
    (petId: string) => {
      setState((prev) => {
        if (prev.user.coins < 20) {
          notify('Need 20 coins for a pet treat!');
          return prev;
        }
        let evolved = false;
        const pets = prev.pets.map((p) => {
          if (p.id !== petId) return p;
          const nextHappy = Math.min(100, p.happiness + 12);
          const nextSteps = p.stepsContributed + 300;
          const nextStage: 1 | 2 | 3 = nextSteps >= 5000 ? 3 : nextSteps >= 2200 ? 2 : 1;
          if (nextStage > p.stage) evolved = true;
          return { ...p, happiness: nextHappy, stepsContributed: nextSteps, stage: nextStage };
        });
        const missions = prev.missions.map((m) => (m.category === 'pet' ? { ...m, currentValue: 1, completed: true } : m));
        const achievements = prev.achievements.map((a) =>
          a.id === 'ach-4' && pets.some((p) => p.happiness >= 95) ? { ...a, unlocked: true, unlockedDate: getTodayISO() } : a
        );
        if (evolved) {
          setActiveUnlockCelebration({ title: 'Your Pet Evolved!', subtitle: 'Your walking care helped your companion reach a new stage!' });
        }
        pushFloating('Happy Pet! +15 XP', 'pet');
        return { ...prev, user: { ...prev.user, coins: prev.user.coins - 20, xp: prev.user.xp + 15 }, pets, missions, achievements };
      });
    },
    [notify, pushFloating]
  );

  const renamePet = useCallback((petId: string, name: string) => {
    const clean = name.trim();
    if (!clean) return;
    setState((prev) => ({ ...prev, pets: prev.pets.map((p) => (p.id === petId ? { ...p, name: clean } : p)) }));
    notify(`Pet renamed to ${clean}!`);
  }, [notify]);

  const equipPetAccessory = useCallback((petId: string, accessory: string) => {
    setState((prev) => ({ ...prev, pets: prev.pets.map((p) => (p.id === petId ? { ...p, accessory } : p)) }));
    notify(`Equipped ${accessory}!`);
  }, [notify]);

  const openMysteryChest = useCallback(
    (tier: 'bronze' | 'silver' | 'cosmic') => {
      const costMap = { bronze: 80, silver: 160, cosmic: 280 };
      const cost = costMap[tier];
      if (state.user.coins < cost) {
        notify(`Need ${cost} coins to open this chest!`);
        return null;
      }
      const lockedRewards = state.rewards.filter((r) => !r.unlocked);
      const chosenReward = lockedRewards.length > 0 ? lockedRewards[Math.floor(Math.random() * lockedRewards.length)] : undefined;
      const bonusCoins = tier === 'cosmic' ? 140 : tier === 'silver' ? 85 : 45;
      const bonusXp = tier === 'cosmic' ? 180 : tier === 'silver' ? 110 : 60;
      setState((prev) => ({
        ...prev,
        user: { ...prev.user, coins: prev.user.coins - cost + bonusCoins, xp: prev.user.xp + bonusXp },
        rewards: chosenReward ? prev.rewards.map((r) => (r.id === chosenReward.id ? { ...r, unlocked: true } : r)) : prev.rewards,
      }));
      pushFloating(`+${bonusCoins} Coins & +${bonusXp} XP`, 'coins');
      return { reward: chosenReward, coins: bonusCoins, xp: bonusXp };
    },
    [state.user.coins, state.rewards, notify, pushFloating]
  );

  const claimMission = useCallback(
    (missionId: string) => {
      setState((prev) => {
        const mission = prev.missions.find((m) => m.id === missionId);
        if (!mission || !mission.completed || mission.claimed) return prev;
        pushFloating(`+${mission.rewardCoins} Coins!`, 'coins');
        return {
          ...prev,
          user: { ...prev.user, coins: prev.user.coins + mission.rewardCoins, xp: prev.user.xp + mission.rewardXp },
          missions: prev.missions.map((m) => (m.id === missionId ? { ...m, claimed: true } : m)),
        };
      });
    },
    [pushFloating]
  );

  const contributeToDestination = useCallback(
    (destId: string, steps: number) => {
      setState((prev) => {
        let justCompleted = false;
        let rewardCoins = 0;
        let countryName = '';
        const updated = prev.destinations.map((d) => {
          if (d.id !== destId) return d;
          const nextProg = Math.min(d.stepsRequired, d.stepsProgress + steps);
          if (!d.completed && nextProg >= d.stepsRequired) {
            justCompleted = true;
            rewardCoins = d.rewardCoins;
            countryName = d.country;
          }
          return {
            ...d,
            stepsProgress: nextProg,
            completed: d.completed || nextProg >= d.stepsRequired,
            stampedDate: nextProg >= d.stepsRequired ? d.stampedDate ?? getTodayISO() : d.stampedDate,
          };
        });
        if (justCompleted) {
          setActiveUnlockCelebration({
            title: `${countryName} Stamp Unlocked!`,
            subtitle: `You earned +${rewardCoins} coins and a new Travel Collectible!`,
          });
        }
        return { ...prev, user: { ...prev.user, coins: prev.user.coins + rewardCoins }, destinations: updated };
      });
      pushFloating(`+${steps} Travel Steps`, 'energy');
    },
    [pushFloating]
  );

  const cheerFriend = useCallback(
    (friendId: string) => {
      setState((prev) => ({
        ...prev,
        user: { ...prev.user, coins: prev.user.coins + 15 },
        friends: prev.friends.map((f) => (f.id === friendId ? { ...f, cheeredToday: true } : f)),
        missions: prev.missions.map((m) => (m.category === 'family' ? { ...m, currentValue: 1, completed: true } : m)),
      }));
      pushFloating('Cheer sent! +15 Coins', 'coins');
    },
    [pushFloating]
  );

  const addFriendByName = useCallback(
    (name: string, isFamily: boolean) => {
      const clean = name.trim();
      if (!clean) return;
      setState((prev) => ({
        ...prev,
        friends: [
          ...prev.friends,
          { id: `fr-${Date.now()}`, name: clean, avatarId: isFamily ? 'botanist' : 'adventurer', ageGroup: 'adult', todaySteps: 2800, weeklySteps: 19400, favoriteWorld: 'Forest Kingdom', cheeredToday: false, isFamily },
        ],
      }));
      notify(`${clean} added to your ${isFamily ? 'Family Circle' : 'Friends'}!`);
    },
    [notify]
  );

  const contributeFamilySteps = useCallback(
    (steps: number) => {
      setState((prev) => ({
        ...prev,
        familyExpedition: {
          ...prev.familyExpedition,
          members: prev.familyExpedition.members.map((m, idx) => (idx === 0 ? { ...m, stepsContributed: m.stepsContributed + steps } : m)),
        },
        missions: prev.missions.map((m) => (m.category === 'family' ? { ...m, currentValue: 1, completed: true } : m)),
        achievements: prev.achievements.map((a) => (a.id === 'ach-6' ? { ...a, unlocked: true, unlockedDate: getTodayISO() } : a)),
      }));
      pushFloating(`+${steps} Shared Family Steps`, 'energy');
    },
    [pushFloating]
  );

  const claimFamilyReward = useCallback(() => {
    setState((prev) => {
      if (prev.familyExpedition.claimed) return prev;
      return {
        ...prev,
        user: { ...prev.user, coins: prev.user.coins + prev.familyExpedition.rewardCoins, xp: prev.user.xp + 200 },
        familyExpedition: { ...prev.familyExpedition, claimed: true },
      };
    });
    notify('Family Expedition reward claimed!');
  }, [notify]);

  const sendChatMessage = useCallback(
    async (text: string) => {
      const clean = text.trim();
      if (!clean) return;
      const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const userMsg = { id: `u-${Date.now()}`, sender: 'user' as const, text: clean, timestamp: nowLabel };
      setState((prev) => ({ ...prev, chatMessages: [...prev.chatMessages, userMsg] }));
      const { reply } = await generateCompanionReply(clean, state);
      const aiMsg = { id: `a-${Date.now() + 1}`, sender: 'ai' as const, text: reply, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
      setState((prev) => ({ ...prev, chatMessages: [...prev.chatMessages, aiMsg] }));
    },
    [state]
  );

  const updateUserProfile = useCallback((patch: Partial<UserProfile>) => {
    setState((prev) => ({ ...prev, user: { ...prev.user, ...patch } }));
    notify('Profile updated!');
  }, [notify]);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const updateNotifications = useCallback((patch: Partial<NotificationSettings>) => {
    setState((prev) => ({ ...prev, notifications: { ...prev.notifications, ...patch } }));
  }, []);

  const updateAccessibility = useCallback((patch: Partial<AccessibilitySettings>) => {
    setState((prev) => ({ ...prev, accessibility: { ...prev.accessibility, ...patch } }));
  }, []);

  const resetDemoProgress = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY);
    goalConfettiShownRef.current = false;
    setState({ ...INITIAL_STATE, currentScreen: 'home', isAuthenticated: true, hasCompletedOnboarding: true });
    notify('Demo data reset to fresh adventure state.');
  }, [notify]);

  const dismissUnlockCelebration = useCallback(() => {
    setActiveUnlockCelebration(null);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      state, floatingRewards, toastMessage, showGoalConfetti, activeUnlockCelebration, dismissUnlockCelebration,
      navigate, completeOnboarding, login, register, logout, addSteps, toggleAutoWalk, setSensorMode,
      updateDailyGoal, unlockWorld, unlockWorldElement, selectPet, feedPet, renamePet, equipPetAccessory,
      openMysteryChest, claimMission, contributeToDestination, cheerFriend, addFriendByName, contributeFamilySteps,
      claimFamilyReward, sendChatMessage, updateUserProfile, setTheme, updateNotifications, updateAccessibility,
      resetDemoProgress, notify,
    }),
    [
      state, floatingRewards, toastMessage, showGoalConfetti, activeUnlockCelebration, dismissUnlockCelebration,
      navigate, completeOnboarding, login, register, logout, addSteps, toggleAutoWalk, setSensorMode,
      updateDailyGoal, unlockWorld, unlockWorldElement, selectPet, feedPet, renamePet, equipPetAccessory,
      openMysteryChest, claimMission, contributeToDestination, cheerFriend, addFriendByName, contributeFamilySteps,
      claimFamilyReward, sendChatMessage, updateUserProfile, setTheme, updateNotifications, updateAccessibility,
      resetDemoProgress, notify,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}