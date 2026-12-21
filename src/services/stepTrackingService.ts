import { AgeGroup, StepDayRecord } from '../types/stepverse';

export interface StepPermissionStatus {
  granted: boolean;
  platform: 'android_health_connect' | 'ios_healthkit' | 'web_motion' | 'browser_demo';
  message: string;
}

export interface IStepProvider {
  readonly id: 'demo' | 'health_connect' | 'healthkit' | 'motion_sensor';
  readonly displayName: string;
  readonly isSimulated: boolean;
  requestPermission(): Promise<StepPermissionStatus>;
  readTodaySteps(): Promise<number>;
}

export class StepDeduplicator {
  private lastAcceptedTimestamp = 0;
  private lastNativeTotal = 0;
  constructor(private readonly minIntervalMs = 250) {}

  acceptStepDelta(rawDelta: number, now = Date.now()): number {
    if (rawDelta <= 0) return 0;
    if (now - this.lastAcceptedTimestamp < this.minIntervalMs) return 0;
    this.lastAcceptedTimestamp = now;
    return Math.round(rawDelta);
  }

  reconcileNativeTotal(reportedTotal: number): number {
    if (reportedTotal <= this.lastNativeTotal) return 0;
    const delta = reportedTotal - this.lastNativeTotal;
    this.lastNativeTotal = reportedTotal;
    return delta;
  }
}

export function calculateMetricsFromSteps(steps: number, ageGroup: AgeGroup): Pick<StepDayRecord, 'distanceKm' | 'calories' | 'activeMinutes'> {
  const strideMeters: Record<AgeGroup, number> = { child: 0.56, teen: 0.72, adult: 0.76, senior: 0.65 };
  const calPerStep: Record<AgeGroup, number> = { child: 0.03, teen: 0.04, adult: 0.042, senior: 0.036 };
  return {
    distanceKm: Number(((steps * strideMeters[ageGroup]) / 1000).toFixed(2)),
    calories: Math.round(steps * calPerStep[ageGroup]),
    activeMinutes: Math.max(0, Math.round(steps / 96)),
  };
}

export class HealthConnectAdapter implements IStepProvider {
  readonly id = 'health_connect' as const;
  readonly displayName = 'Android Health Connect';
  readonly isSimulated = false;
  async requestPermission(): Promise<StepPermissionStatus> {
    const hasNativeBridge = typeof window !== 'undefined' && 'AndroidHealthConnect' in window;
    if (!hasNativeBridge) {
      return { granted: false, platform: 'android_health_connect', message: 'Android Health Connect native bridge not detected in browser. Running Interactive Demo Mode instead.' };
    }
    return { granted: true, platform: 'android_health_connect', message: 'Connected to Android Health Connect.' };
  }
  async readTodaySteps(): Promise<number> { return 0; }
}

export class HealthKitAdapter implements IStepProvider {
  readonly id = 'healthkit' as const;
  readonly displayName = 'Apple HealthKit';
  readonly isSimulated = false;
  async requestPermission(): Promise<StepPermissionStatus> {
    const hasNativeBridge =
      typeof window !== 'undefined' &&
      'webkit' in window &&
      Boolean((window as unknown as { webkit?: { messageHandlers?: { healthKit?: unknown } } }).webkit?.messageHandlers?.healthKit);
    if (!hasNativeBridge) {
      return { granted: false, platform: 'ios_healthkit', message: 'Apple HealthKit native bridge is only available inside iOS native builds. Use Browser Interactive Demo Mode here.' };
    }
    return { granted: true, platform: 'ios_healthkit', message: 'Connected to Apple HealthKit.' };
  }
  async readTodaySteps(): Promise<number> { return 0; }
}

export class BrowserDemoStepProvider implements IStepProvider {
  readonly id = 'demo' as const;
  readonly displayName = 'Browser Interactive Demo Mode';
  readonly isSimulated = true;
  async requestPermission(): Promise<StepPermissionStatus> {
    return { granted: true, platform: 'browser_demo', message: 'Interactive Demo Mode active — test walking, auto-walk, and world progression safely in your browser.' };
  }
  async readTodaySteps(): Promise<number> { return 0; }
}