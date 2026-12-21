import { AppState } from '../types/stepverse';

export interface AIResponse {
  reply: string;
  source: 'api' | 'local-companion';
}

export async function generateCompanionReply(prompt: string, state: AppState): Promise<AIResponse> {
  const endpoint = import.meta.env.VITE_AI_API_URL as string | undefined;
  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          context: {
            name: state.user.name,
            ageGroup: state.user.ageGroup,
            todaySteps: state.todaySteps.steps,
            goal: state.user.dailyStepGoal,
            streakDays: state.user.streakDays,
            activeWorld: state.worlds.find((w) => w.id === state.activeWorldId)?.name,
          },
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { reply?: string };
        if (data.reply) return { reply: data.reply, source: 'api' };
      }
    } catch {
      // Fallback to local companion
    }
  }
  return { reply: buildLocalCompanionReply(prompt, state), source: 'local-companion' };
}

function buildLocalCompanionReply(prompt: string, state: AppState): string {
  const q = prompt.toLowerCase();
  const { user, todaySteps, history, worlds, pets, destinations } = state;
  const remaining = Math.max(0, user.dailyStepGoal - todaySteps.steps);
  const activeWorld = worlds.find((w) => w.id === state.activeWorldId) ?? worlds[0];
  const activePet = pets.find((p) => p.id === state.activePetId) ?? pets[0];
  const avgHistory = Math.round(history.reduce((acc, d) => acc + d.steps, 0) / Math.max(1, history.length));
  const nextDest = destinations.find((d) => !d.completed) ?? destinations[0];

  if (q.includes('medical') || q.includes('pain') || q.includes('diagnos') || q.includes('injury') || q.includes('doctor')) {
    return "I'm your friendly walking companion, not a medical professional, so I can't give medical advice or diagnoses. If you feel discomfort or pain, please rest gently and check with a qualified healthcare professional.";
  }
  if (q.includes('trend') || q.includes('progress') || q.includes('how am i') || q.includes('stats')) {
    const diff = todaySteps.steps - avgHistory;
    const trendLine = diff >= 0
      ? `Your pace is ${diff.toLocaleString()} steps above your recent daily average of ${avgHistory.toLocaleString()} steps!`
      : `Your recent daily average is ${avgHistory.toLocaleString()} steps, and you're already at ${todaySteps.steps.toLocaleString()} today.`;
    return `${trendLine} You've maintained a ${user.streakDays}-day consistency streak, and your ${activeWorld.name} is thriving!`;
  }
  if (q.includes('mission') || q.includes('destin') || q.includes('travel') || q.includes('world')) {
    const lockedNode = activeWorld.elements.find((e) => !e.unlocked);
    if (lockedNode) {
      return `Right now in ${activeWorld.name}, you can unlock "${lockedNode.name}" for ${lockedNode.energyCost} World Energy (you have ${user.worldEnergy}). Also, ${nextDest.country} (${nextDest.landmark}) is ready in your Travel Passport!`;
    }
    return `You've discovered everything in ${activeWorld.name}! Would you like to explore ${nextDest.country} in your Travel Passport or unlock another Living World?`;
  }
  if (q.includes('pet') || q.includes('egg')) {
    return `${activePet.name} (${activePet.species}) currently has ${activePet.happiness}% happiness! Taking a short 500-step stroll or sharing a treat in the Pet Centre helps ${activePet.name} grow closer to their next evolution stage.`;
  }
  if (q.includes('goal') || q.includes('suggest') || q.includes('tip') || q.includes('motivat')) {
    if (remaining === 0) {
      return `Amazing work, ${user.name}! You've already completed your ${user.dailyStepGoal.toLocaleString()}-step goal today!`;
    }
    const minWalk = Math.max(3, Math.round(remaining / 100));
    return `Only ${remaining.toLocaleString()} more steps to reach today's goal! That's roughly a peaceful ${minWalk}-minute stroll. Even breaking it into two short walks helps ${activeWorld.name} grow!`;
  }
  return `Your activity is moving forward wonderfully, ${user.name}! You have ${todaySteps.steps.toLocaleString()} steps today and ${activePet.name} is cheering you on. Would you like to check your trends, get a gentle goal suggestion, or explore ${nextDest.country}?`;
}