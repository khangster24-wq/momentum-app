import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  onboarding: 'momentum:onboarding',
  days: 'momentum:days',
} as const;

export type OnboardingState = {
  completedOnboarding: boolean;
  jobSearchActionTypes: string[];
  wellnessActionTypes: string[];
};

export type DayRecord = {
  jobSearchDone: boolean;
  wellnessDone: boolean;
  jobSearchNote?: string;
  wellnessNote?: string;
};

// Keyed by date in "YYYY-MM-DD" form.
export type DaysMap = Record<string, DayRecord>;

export async function getOnboardingState(): Promise<OnboardingState | null> {
  const raw = await AsyncStorage.getItem(KEYS.onboarding);
  return raw ? (JSON.parse(raw) as OnboardingState) : null;
}

export async function setOnboardingState(state: OnboardingState): Promise<void> {
  await AsyncStorage.setItem(KEYS.onboarding, JSON.stringify(state));
}

export async function getDays(): Promise<DaysMap> {
  const raw = await AsyncStorage.getItem(KEYS.days);
  return raw ? (JSON.parse(raw) as DaysMap) : {};
}

export async function setDayRecord(date: string, record: DayRecord): Promise<void> {
  const days = await getDays();
  days[date] = record;
  await AsyncStorage.setItem(KEYS.days, JSON.stringify(days));
}

export async function exportAllData(): Promise<string> {
  const [onboarding, days] = await Promise.all([getOnboardingState(), getDays()]);
  return JSON.stringify({ onboarding, days }, null, 2);
}
