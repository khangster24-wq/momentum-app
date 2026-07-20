import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  onboarding: 'momentum:onboarding',
  days: 'momentum:days',
  reminderSettings: 'momentum:reminderSettings',
} as const;

export type OnboardingState = {
  completedOnboarding: boolean;
  jobSearchActionTypes: string[];
  wellnessActionTypes: string[];
};

export type ReminderSettings = {
  enabled: boolean;
  // 24-hour "HH:mm" local time.
  time: string;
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

export async function getReminderSettings(): Promise<ReminderSettings | null> {
  const raw = await AsyncStorage.getItem(KEYS.reminderSettings);
  return raw ? (JSON.parse(raw) as ReminderSettings) : null;
}

export async function setReminderSettings(settings: ReminderSettings): Promise<void> {
  await AsyncStorage.setItem(KEYS.reminderSettings, JSON.stringify(settings));
}

export async function exportAllData(): Promise<string> {
  const [onboarding, days, reminderSettings] = await Promise.all([
    getOnboardingState(),
    getDays(),
    getReminderSettings(),
  ]);
  return JSON.stringify({ onboarding, days, reminderSettings }, null, 2);
}
