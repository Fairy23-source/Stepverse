import {
  Achievement,
  ActivityLevel,
  AgeGroup,
  AppState,
  DailyMission,
  MysteryEgg,
  RewardItem,
  StepDayRecord,
  TravelDestination,
  VirtualPet,
  VirtualWorld,
} from '../types/stepverse';

export function getTodayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getRecommendedGoal(ageGroup: AgeGroup, activity: ActivityLevel): number {
  const baseByAge: Record<AgeGroup, number> = { child: 5000, teen: 7500, adult: 8000, senior: 4500 };
  const multiplier: Record<ActivityLevel, number> = { gentle: 0.75, moderate: 1, active: 1.25, explorer: 1.45 };
  return Math.round((baseByAge[ageGroup] * multiplier[activity]) / 500) * 500;
}

export function buildDemoHistory(): StepDayRecord[] {
  const sampleSteps = [4120, 5680, 6240, 4890, 7410, 8120, 6950, 5340, 7820, 8640, 9150, 6420, 7980];
  const today = new Date();
  return sampleSteps.map((steps, index) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (sampleSteps.length - index));
    return {
      date: d.toISOString().slice(0, 10),
      steps,
      distanceKm: Number((steps * 0.00075).toFixed(2)),
      calories: Math.round(steps * 0.04),
      activeMinutes: Math.round(steps / 98),
      source: 'demo',
    };
  });
}

export const INITIAL_WORLDS: VirtualWorld[] = [
  {
    id: 'forest-kingdom',
    name: 'Forest Kingdom',
    subtitle: 'Sunlit pines, whispering rivers & cozy cottages',
    themeGradient: 'from-emerald-100 via-teal-50 to-sky-100 dark:from-emerald-950/60 dark:via-slate-900 dark:to-teal-950/50',
    accentColor: '#34D399',
    unlockCostSteps: 0,
    unlocked: true,
    level: 2,
    missionTitle: 'Grow the Whispering Grove & Discover Deer',
    missionDone: false,
    elements: [
      { id: 'fk-1', name: 'Emerald Pine Grove', type: 'forest', energyCost: 300, unlocked: true, discoveryFact: 'Ancient trees store stories of every morning walk.', xPercent: 18, yPercent: 62 },
      { id: 'fk-2', name: 'Lantern Cottage', type: 'house', energyCost: 500, unlocked: true, discoveryFact: 'Travelers rest here with warm herbal tea.', xPercent: 48, yPercent: 56 },
      { id: 'fk-3', name: 'Silver Falls', type: 'waterfall', energyCost: 700, unlocked: false, discoveryFact: 'Sparkling mist turns rainbows across the valley.', xPercent: 78, yPercent: 44 },
      { id: 'fk-4', name: 'Moonpetal Garden', type: 'garden', energyCost: 900, unlocked: false, discoveryFact: 'Flowers bloom brighter whenever you stay consistent.', xPercent: 32, yPercent: 76 },
      { id: 'fk-5', name: 'Starlight Treehouse Castle', type: 'castle', energyCost: 1200, unlocked: false, discoveryFact: 'Overlooks the entire emerald canopy.', xPercent: 66, yPercent: 28 },
    ],
  },
  {
    id: 'ocean-paradise',
    name: 'Ocean Paradise',
    subtitle: 'Coral lagoons, floating islands & friendly dolphins',
    themeGradient: 'from-sky-100 via-cyan-50 to-indigo-100 dark:from-sky-950/60 dark:via-slate-900 dark:to-indigo-950/50',
    accentColor: '#38BDF8',
    unlockCostSteps: 1500,
    unlocked: true,
    level: 1,
    missionTitle: 'Unlock Coral Island & Sea Turtle Cove',
    missionDone: false,
    elements: [
      { id: 'op-1', name: 'Turquoise Coral Island', type: 'island', energyCost: 400, unlocked: true, discoveryFact: 'Singing shells echo your walking rhythm.', xPercent: 26, yPercent: 58 },
      { id: 'op-2', name: 'Dolphin Lagoon', type: 'animal', energyCost: 650, unlocked: false, discoveryFact: 'Playful dolphins leap along the horizon.', xPercent: 56, yPercent: 64 },
      { id: 'op-3', name: 'Lighthouse Villa', type: 'house', energyCost: 850, unlocked: false, discoveryFact: 'Guides ships safely home across pastel seas.', xPercent: 76, yPercent: 42 },
      { id: 'op-4', name: 'Pearl Cascade', type: 'waterfall', energyCost: 1100, unlocked: false, discoveryFact: 'A waterfall flowing directly into turquoise waters.', xPercent: 42, yPercent: 36 },
    ],
  },
  {
    id: 'snow-valley',
    name: 'Snow Valley',
    subtitle: 'Aurora skies, cozy chalets & crystalline peaks',
    themeGradient: 'from-blue-100 via-indigo-50 to-purple-100 dark:from-blue-950/60 dark:via-slate-900 dark:to-purple-950/50',
    accentColor: '#818CF8',
    unlockCostSteps: 3000,
    unlocked: false,
    level: 1,
    missionTitle: 'Build the Aurora Chalet',
    missionDone: false,
    elements: [
      { id: 'sv-1', name: 'Frost Pine Sanctuary', type: 'forest', energyCost: 500, unlocked: false, discoveryFact: 'Snowflakes shimmer like diamonds on evergreen needles.', xPercent: 24, yPercent: 60 },
      { id: 'sv-2', name: 'Aurora Timber Chalet', type: 'house', energyCost: 800, unlocked: false, discoveryFact: 'A warm fireplace glows under northern lights.', xPercent: 55, yPercent: 54 },
      { id: 'sv-3', name: 'Crystal Peak', type: 'mountain', energyCost: 1200, unlocked: false, discoveryFact: 'From the summit, six worlds are visible.', xPercent: 78, yPercent: 34 },
    ],
  },
  {
    id: 'magical-mountains',
    name: 'Magical Mountains',
    subtitle: 'Floating cliffs, cloud bridges & mist valleys',
    themeGradient: 'from-purple-100 via-fuchsia-50 to-pink-100 dark:from-purple-950/60 dark:via-slate-900 dark:to-pink-950/50',
    accentColor: '#C084FC',
    unlockCostSteps: 4500,
    unlocked: false,
    level: 1,
    missionTitle: 'Reach the Cloud Citadel',
    missionDone: false,
    elements: [
      { id: 'mm-1', name: 'Sky Blossom Terrace', type: 'garden', energyCost: 600, unlocked: false, discoveryFact: 'Lavender blossoms float gently on mountain breezes.', xPercent: 28, yPercent: 64 },
      { id: 'mm-2', name: 'Cloudspire Summit', type: 'mountain', energyCost: 1000, unlocked: false, discoveryFact: 'Steps echo as peaceful chimes across the ridge.', xPercent: 64, yPercent: 34 },
      { id: 'mm-3', name: 'Celestial Citadel', type: 'castle', energyCost: 1500, unlocked: false, discoveryFact: 'Home to ancient star-map archives.', xPercent: 48, yPercent: 48 },
    ],
  },
  {
    id: 'space-adventure',
    name: 'Space Adventure',
    subtitle: 'Pastel nebulae, moon domes & comet gardens',
    themeGradient: 'from-indigo-100 via-violet-50 to-sky-100 dark:from-indigo-950/80 dark:via-slate-950 dark:to-violet-950/70',
    accentColor: '#A78BFA',
    unlockCostSteps: 6500,
    unlocked: false,
    level: 1,
    missionTitle: 'Establish the Lunar Dome',
    missionDone: false,
    elements: [
      { id: 'sa-1', name: 'Starlight Glass Dome', type: 'house', energyCost: 800, unlocked: false, discoveryFact: 'A zero-gravity conservatory filled with earth flora.', xPercent: 34, yPercent: 58 },
      { id: 'sa-2', name: 'Floating Asteroid Isle', type: 'island', energyCost: 1200, unlocked: false, discoveryFact: 'Orbiting crystals hum gentle melodies.', xPercent: 68, yPercent: 40 },
      { id: 'sa-3', name: 'Nebula Observatory', type: 'castle', energyCost: 1600, unlocked: false, discoveryFact: 'Maps distant constellations for walkers.', xPercent: 50, yPercent: 28 },
    ],
  },
  {
    id: 'fantasy-city',
    name: 'Fantasy City',
    subtitle: 'Skyline gardens, lantern canals & grand clocktowers',
    themeGradient: 'from-pink-100 via-rose-50 to-amber-100 dark:from-rose-950/60 dark:via-slate-900 dark:to-amber-950/50',
    accentColor: '#F472B6',
    unlockCostSteps: 8500,
    unlocked: false,
    level: 1,
    missionTitle: 'Illuminate the Grand Promenade',
    missionDone: false,
    elements: [
      { id: 'fc-1', name: 'Lantern Canal Plaza', type: 'garden', energyCost: 900, unlocked: false, discoveryFact: 'Paper lanterns light up with every evening stroll.', xPercent: 30, yPercent: 66 },
      { id: 'fc-2', name: 'Skybridge Villas', type: 'house', energyCost: 1300, unlocked: false, discoveryFact: 'Connected by vine-draped walkways.', xPercent: 62, yPercent: 52 },
      { id: 'fc-3', name: 'Grand Crown Spire', type: 'castle', energyCost: 1800, unlocked: false, discoveryFact: 'Celebrates explorers from every generation.', xPercent: 48, yPercent: 26 },
    ],
  },
];

export const INITIAL_PETS: VirtualPet[] = [
  { id: 'pet-cat', species: 'Mochi Cloud Cat', category: 'cat', name: 'Mochi', rarity: 'Common', happiness: 86, stage: 1, stepsContributed: 1450, outfit: 'Star Scarf', accessory: 'Bell Collar', unlocked: true, personality: 'Curious & cozy purrer' },
  { id: 'pet-dog', species: 'Sunny Corgi Pup', category: 'dog', name: 'Pip', rarity: 'Common', happiness: 80, stage: 1, stepsContributed: 600, outfit: 'Explorer Cape', accessory: 'Trail Bandana', unlocked: true, personality: 'Loyal trail buddy' },
  { id: 'pet-panda', species: 'Bamboo Sprout Panda', category: 'panda', name: 'Boba', rarity: 'Rare', happiness: 75, stage: 1, stepsContributed: 0, outfit: 'None', accessory: 'Leaf Hat', unlocked: false, personality: 'Gentle & zen walker' },
  { id: 'pet-dragon', species: 'Pastel Comet Dragon', category: 'dragon', name: 'Lumi', rarity: 'Mythic', happiness: 90, stage: 1, stepsContributed: 0, outfit: 'None', accessory: 'Starlight Crown', unlocked: false, personality: 'Playful spark-breather' },
  { id: 'pet-bird', species: 'Skyline Songbird', category: 'bird', name: 'Aria', rarity: 'Rare', happiness: 82, stage: 1, stepsContributed: 0, outfit: 'None', accessory: 'Feather Ribbon', unlocked: false, personality: 'Cheerful morning singer' },
  { id: 'pet-fantasy', species: 'Stardust Fox Spirit', category: 'fantasy', name: 'Kitsu', rarity: 'Mythic', happiness: 92, stage: 1, stepsContributed: 0, outfit: 'None', accessory: 'Moon Pendant', unlocked: false, personality: 'Magical world guide' },
];

export const INITIAL_EGGS: MysteryEgg[] = [
  { id: 'egg-bamboo', name: 'Mint Bamboo Egg', stepsRequired: 1500, stepsProgress: 950, hatched: false, targetPetId: 'pet-panda' },
  { id: 'egg-sky', name: 'Sky Song Egg', stepsRequired: 2500, stepsProgress: 400, hatched: false, targetPetId: 'pet-bird' },
  { id: 'egg-comet', name: 'Pastel Comet Egg', stepsRequired: 4000, stepsProgress: 200, hatched: false, targetPetId: 'pet-dragon' },
  { id: 'egg-stardust', name: 'Aurora Spirit Egg', stepsRequired: 5500, stepsProgress: 0, hatched: false, targetPetId: 'pet-fantasy' },
];

export const INITIAL_REWARDS: RewardItem[] = [
  { id: 'rew-1', title: 'Star Explorer Cloak', category: 'avatar_outfit', rarity: 'Rare', description: 'Pastel lavender adventure cloak for your profile.', unlocked: true },
  { id: 'rew-2', title: 'Golden Compass Badge', category: 'collectible_card', rarity: 'Common', description: 'Earned on your first journey.', unlocked: true },
  { id: 'rew-3', title: 'Sakura Lantern Decor', category: 'world_decor', rarity: 'Rare', description: 'Adds glowing lanterns to any unlocked world.', unlocked: false },
  { id: 'rew-4', title: 'Rainbow Cloud Wings', category: 'pet_accessory', rarity: 'Epic', description: 'Cute wings your pet can wear!', unlocked: false },
  { id: 'rew-5', title: 'Cosmic Pastel Theme', category: 'theme', rarity: 'Epic', description: 'Special shimmering aura across cards.', unlocked: false },
  { id: 'rew-6', title: 'Sunhat Explorer Set', category: 'avatar_outfit', rarity: 'Common', description: 'Breezy outfit for sunny strolls.', unlocked: false },
];

export const INITIAL_DESTINATIONS: TravelDestination[] = [
  { id: 'india', country: 'India', landmark: 'Jaipur & Taj Heritage Trail', tagline: 'Pink City courtyards, Himalayan breezes & vibrant bazaars', stepsRequired: 3000, stepsProgress: 2150, completed: false, facts: ['Jaipur is fondly known as the Pink City for its warm terracotta-hued architecture.', 'Stepwells like Chand Baori have over 3,500 symmetrical steps descending 13 stories!'], missionText: 'Walk 3,000 steps along the Heritage Trail to earn the Lotus Stamp.', collectibleTitle: 'Golden Peacock Postcard', rewardCoins: 180, accent: '#FB923C' },
  { id: 'japan', country: 'Japan', landmark: 'Kyoto Bamboo & Sakura Path', tagline: 'Torii gates, cherry blossoms & serene tea gardens', stepsRequired: 3500, stepsProgress: 3500, completed: true, stampedDate: getTodayISO(), facts: ['Walking through Arashiyama bamboo grove creates natural soothing wind music.', 'Japan celebrates “Shinrin-yoku,” or peaceful forest bathing walks.'], missionText: 'Completed! Your Kyoto Sakura Stamp shines in your passport.', collectibleTitle: 'Kyoto Torii Lantern Card', rewardCoins: 200, accent: '#F472B6' },
  { id: 'paris', country: 'Paris', landmark: 'Seine River & Eiffel Promenade', tagline: 'Sunlit boulevards, riverside bookstalls & cafés', stepsRequired: 4000, stepsProgress: 850, completed: false, facts: ['The Eiffel Tower has 1,665 steps from ground level to its summit.', 'Parisian parks like Jardin du Luxembourg are designed for leisurely strolls.'], missionText: 'Walk 4,000 steps along the Seine to collect the Croissant Stamp.', collectibleTitle: 'Twilight Eiffel Sketch', rewardCoins: 220, accent: '#A78BFA' },
  { id: 'switzerland', country: 'Switzerland', landmark: 'Alpine Meadow Trail', tagline: 'Emerald valleys, wildflowers & snowy horizons', stepsRequired: 4500, stepsProgress: 0, completed: false, facts: ['Switzerland maintains over 65,000 km of scenic marked walking trails.', 'Alpine meadows bloom with edelweiss and gentians each summer.'], missionText: 'Journey 4,500 steps through alpine air for the Edelweiss Stamp.', collectibleTitle: 'Glacier Express Card', rewardCoins: 250, accent: '#38BDF8' },
  { id: 'italy', country: 'Italy', landmark: 'Venice & Amalfi Coastline', tagline: 'Pastel cliffside villages, bridges & piazzas', stepsRequired: 4500, stepsProgress: 0, completed: false, facts: ['Venice has more than 400 pedestrian footbridges connecting 118 small islands.', 'The Amalfi Coast “Path of the Gods” offers sweeping Mediterranean views.'], missionText: 'Walk 4,500 steps across sunlit bridges for the Gondola Stamp.', collectibleTitle: 'Amalfi Lemon Tile Card', rewardCoins: 250, accent: '#FBBF24' },
  { id: 'australia', country: 'Australia', landmark: 'Sydney Harbour & Coral Coast', tagline: 'Coastal boardwalks, eucalyptus trails & ocean breezes', stepsRequired: 5000, stepsProgress: 0, completed: false, facts: ['The Bondi to Coogee coastal walk spans dramatic sandstone cliffs and ocean pools.', 'Koalas sleep up to 20 hours a day in fragrant eucalyptus canopies.'], missionText: 'Stroll 5,000 coastal steps to earn the Harbour Wave Stamp.', collectibleTitle: 'Great Barrier Coral Card', rewardCoins: 280, accent: '#34D399' },
  { id: 'egypt', country: 'Egypt', landmark: 'Nile Oasis & Pyramid Horizon', tagline: 'Golden dunes, ancient temples & starlit riverbanks', stepsRequired: 5500, stepsProgress: 0, completed: false, facts: ['The Great Pyramid of Giza stood as the tallest human-made structure for 3,800 years.', 'The Nile River flows northward through desert sands, sustaining ancient oases.'], missionText: 'Walk 5,500 steps along the Nile to unlock the Golden Sun Stamp.', collectibleTitle: 'Starlight Oasis Card', rewardCoins: 320, accent: '#F59E0B' },
];

export function buildAdaptiveMissions(dailyGoal: number): DailyMission[] {
  return [
    { id: 'm-goal', title: 'Personal Daily Quest', description: `Reach your personalized goal of ${dailyGoal.toLocaleString()} steps today.`, category: 'steps', targetValue: dailyGoal, currentValue: 3240, rewardCoins: 120, rewardXp: 150, completed: false, claimed: false },
    { id: 'm-morning', title: 'Gentle Morning Spark', description: 'Log a refreshing 1,000-step walk to energize your Living World.', category: 'morning', targetValue: 1000, currentValue: 1000, rewardCoins: 60, rewardXp: 80, completed: true, claimed: false },
    { id: 'm-pet', title: 'Care for Your Companion', description: 'Feed or cheer up your virtual pet in the Pet Centre.', category: 'pet', targetValue: 1, currentValue: 0, rewardCoins: 50, rewardXp: 70, completed: false, claimed: false },
    { id: 'm-travel', title: 'Passport Explorer', description: 'Contribute steps toward a virtual Travel Passport destination.', category: 'travel', targetValue: 500, currentValue: 500, rewardCoins: 75, rewardXp: 90, completed: true, claimed: true },
    { id: 'm-family', title: 'Walk Together, Even Apart', description: 'Send a cheer to a friend or contribute to your family expedition.', category: 'family', targetValue: 1, currentValue: 0, rewardCoins: 80, rewardXp: 100, completed: false, claimed: false },
  ];
}

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: 'ach-1', title: 'First Footsteps', description: 'Started your STEPVERSE adventure.', icon: 'sparkles', unlocked: true, unlockedDate: getTodayISO() },
  { id: 'ach-2', title: 'World Sprout', description: 'Unlocked your first Living World discovery.', icon: 'tree', unlocked: true, unlockedDate: getTodayISO() },
  { id: 'ach-3', title: 'Passport Stamper', description: 'Earned your first virtual country stamp.', icon: 'globe', unlocked: true, unlockedDate: getTodayISO() },
  { id: 'ach-4', title: 'Pet Bestie', description: 'Reached 95+ happiness with a virtual pet.', icon: 'heart', unlocked: false },
  { id: 'ach-5', title: 'Daily Champion', description: 'Completed 100% of your personalized daily step goal.', icon: 'trophy', unlocked: false },
  { id: 'ach-6', title: 'Family Beacon', description: 'Contributed steps to a shared family expedition.', icon: 'users', unlocked: false },
];

export const INITIAL_STATE: AppState = {
  currentScreen: 'splash',
  activeWorldId: 'forest-kingdom',
  activePetId: 'pet-cat',
  isAuthenticated: false,
  hasCompletedOnboarding: false,
  theme: 'light',
  sensorMode: 'demo',
  autoWalkActive: false,
  user: {
    id: 'usr-explorer-1',
    name: 'Aarav',
    email: 'explorer@stepverse.app',
    avatarId: 'astronaut',
    equippedOutfit: 'Star Explorer Cloak',
    ageGroup: 'adult',
    parentManaged: false,
    language: 'en',
    activityLevel: 'moderate',
    dailyStepGoal: 8000,
    level: 4,
    xp: 340,
    coins: 420,
    streakDays: 6,
    worldEnergy: 1250,
    bestDailySteps: 9150,
    joinedDate: '2026-11-01',
    unlockedTheme: 'Pastel Sky',
  },
  notifications: { dailyReminder: true, missionAlerts: true, petCareAlerts: true, familyCheers: true },
  accessibility: { fontScale: 'standard', largeButtons: false, highContrast: false, reducedMotion: false, simpleMode: false, voiceGuidance: false, screenReaderHints: true },
  todaySteps: { date: getTodayISO(), steps: 3240, distanceKm: 2.43, calories: 130, activeMinutes: 33, source: 'demo' },
  history: buildDemoHistory(),
  worlds: INITIAL_WORLDS,
  pets: INITIAL_PETS,
  eggs: INITIAL_EGGS,
  rewards: INITIAL_REWARDS,
  destinations: INITIAL_DESTINATIONS,
  missions: buildAdaptiveMissions(8000),
  achievements: INITIAL_ACHIEVEMENTS,
  friends: [
    { id: 'fr-1', name: 'Maya', avatarId: 'botanist', ageGroup: 'adult', todaySteps: 6120, weeklySteps: 42800, favoriteWorld: 'Ocean Paradise', cheeredToday: false, isFamily: true },
    { id: 'fr-2', name: 'Dada Ji', avatarId: 'stargazer', ageGroup: 'senior', todaySteps: 4350, weeklySteps: 28900, favoriteWorld: 'Forest Kingdom', cheeredToday: true, isFamily: true },
    { id: 'fr-3', name: 'Riya', avatarId: 'adventurer', ageGroup: 'teen', todaySteps: 7840, weeklySteps: 51200, favoriteWorld: 'Space Adventure', cheeredToday: false, isFamily: false },
    { id: 'fr-4', name: 'Leo', avatarId: 'ranger', ageGroup: 'child', todaySteps: 3910, weeklySteps: 25400, favoriteWorld: 'Forest Kingdom', cheeredToday: false, isFamily: true },
  ],
  familyExpedition: {
    id: 'fam-exp-1',
    title: 'Walk Together, Even Apart: Emerald Archipelago',
    destination: 'Shared Starlight Island',
    goalSteps: 30000,
    members: [
      { id: 'usr-explorer-1', name: 'You (Aarav)', avatarId: 'astronaut', stepsContributed: 7420 },
      { id: 'fr-1', name: 'Maya (Mumbai)', avatarId: 'botanist', stepsContributed: 8140 },
      { id: 'fr-2', name: 'Dada Ji (Ahmedabad)', avatarId: 'stargazer', stepsContributed: 5890 },
      { id: 'fr-4', name: 'Leo (London)', avatarId: 'ranger', stepsContributed: 4920 },
    ],
    rewardCoins: 350,
    claimed: false,
  },
  chatMessages: [
    { id: 'msg-init-1', sender: 'ai', text: "Hello Explorer! I'm Astra, your AI walking companion. Your Forest Kingdom is glowing today—would you like a gentle goal tip or a new travel mission?", timestamp: '09:00 AM' },
  ],
};