export type ScreenId =
  | 'splash'
  | 'onboarding'
  | 'login'
  | 'register'
  | 'home'
  | 'steps'
  | 'history'
  | 'world'
  | 'world-explore'
  | 'pets'
  | 'rewards'
  | 'passport'
  | 'missions'
  | 'community'
  | 'family'
  | 'ai'
  | 'story'
  | 'profile'
  | 'settings'
  | 'accessibility';

export type NavTab = 'home' | 'steps' | 'explore' | 'community' | 'profile';
export type AgeGroup = 'child' | 'teen' | 'adult' | 'senior';
export type LanguageCode = 'en' | 'hi' | 'gu';
export type ActivityLevel = 'gentle' | 'moderate' | 'active' | 'explorer';
export type ThemeMode = 'light' | 'dark';
export type FontScale = 'standard' | 'large' | 'xlarge';

export interface NotificationSettings {
  dailyReminder: boolean;
  missionAlerts: boolean;
  petCareAlerts: boolean;
  familyCheers: boolean;
}

export interface AccessibilitySettings {
  fontScale: FontScale;
  largeButtons: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
  simpleMode: boolean;
  voiceGuidance: boolean;
  screenReaderHints: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarId: string;
  equippedOutfit: string;
  ageGroup: AgeGroup;
  parentManaged: boolean;
  guardianName?: string;
  language: LanguageCode;
  activityLevel: ActivityLevel;
  dailyStepGoal: number;
  level: number;
  xp: number;
  coins: number;
  streakDays: number;
  worldEnergy: number;
  bestDailySteps: number;
  joinedDate: string;
  unlockedTheme: string;
}

export interface StepDayRecord {
  date: string;
  steps: number;
  distanceKm: number;
  calories: number;
  activeMinutes: number;
  source: 'demo' | 'health_connect' | 'healthkit' | 'motion_sensor';
}

export interface WorldElement {
  id: string;
  name: string;
  type: 'forest' | 'house' | 'island' | 'waterfall' | 'garden' | 'castle' | 'animal' | 'mountain';
  energyCost: number;
  unlocked: boolean;
  discoveryFact: string;
  xPercent: number;
  yPercent: number;
}

export interface VirtualWorld {
  id: string;
  name: string;
  subtitle: string;
  themeGradient: string;
  accentColor: string;
  unlockCostSteps: number;
  unlocked: boolean;
  level: number;
  elements: WorldElement[];
  missionTitle: string;
  missionDone: boolean;
}

export type PetCategory = 'cat' | 'dog' | 'panda' | 'dragon' | 'bird' | 'fantasy';

export interface VirtualPet {
  id: string;
  species: string;
  category: PetCategory;
  name: string;
  rarity: 'Common' | 'Rare' | 'Mythic';
  happiness: number;
  stage: 1 | 2 | 3;
  stepsContributed: number;
  outfit: string;
  accessory: string;
  unlocked: boolean;
  personality: string;
}

export interface MysteryEgg {
  id: string;
  name: string;
  stepsRequired: number;
  stepsProgress: number;
  hatched: boolean;
  targetPetId: string;
}

export interface RewardItem {
  id: string;
  title: string;
  category: 'pet_accessory' | 'avatar_outfit' | 'world_decor' | 'collectible_card' | 'theme';
  rarity: 'Common' | 'Rare' | 'Epic';
  description: string;
  unlocked: boolean;
}

export interface TravelDestination {
  id: string;
  country: string;
  landmark: string;
  tagline: string;
  stepsRequired: number;
  stepsProgress: number;
  completed: boolean;
  stampedDate?: string;
  facts: string[];
  missionText: string;
  collectibleTitle: string;
  rewardCoins: number;
  accent: string;
}

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  category: 'steps' | 'morning' | 'evening' | 'travel' | 'pet' | 'family';
  targetValue: number;
  currentValue: number;
  rewardCoins: number;
  rewardXp: number;
  completed: boolean;
  claimed: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
}

export interface FriendMember {
  id: string;
  name: string;
  avatarId: string;
  ageGroup: AgeGroup;
  todaySteps: number;
  weeklySteps: number;
  favoriteWorld: string;
  cheeredToday: boolean;
  isFamily: boolean;
}

export interface FamilyExpedition {
  id: string;
  title: string;
  destination: string;
  goalSteps: number;
  members: { id: string; name: string; avatarId: string; stepsContributed: number }[];
  rewardCoins: number;
  claimed: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export interface FloatingReward {
  id: string;
  label: string;
  tone: 'coins' | 'xp' | 'energy' | 'pet';
}

export interface AppState {
  currentScreen: ScreenId;
  activeWorldId: string;
  activePetId: string;
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  theme: ThemeMode;
  sensorMode: 'demo' | 'health_connect' | 'healthkit' | 'motion_sensor';
  autoWalkActive: boolean;
  user: UserProfile;
  notifications: NotificationSettings;
  accessibility: AccessibilitySettings;
  todaySteps: StepDayRecord;
  history: StepDayRecord[];
  worlds: VirtualWorld[];
  pets: VirtualPet[];
  eggs: MysteryEgg[];
  rewards: RewardItem[];
  destinations: TravelDestination[];
  missions: DailyMission[];
  achievements: Achievement[];
  friends: FriendMember[];
  familyExpedition: FamilyExpedition;
  chatMessages: ChatMessage[];
}