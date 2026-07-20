import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getDays,
  setDayRecord,
  getOnboardingState,
  setOnboardingState,
  getReminderSettings,
  setReminderSettings,
} from '../lib/storage';

beforeEach(async () => {
  await AsyncStorage.clear();
});

test('day records round-trip through storage', async () => {
  await setDayRecord('2026-07-20', { jobSearchDone: true, wellnessDone: false });

  const days = await getDays();

  expect(days['2026-07-20']).toEqual({ jobSearchDone: true, wellnessDone: false });
});

test('onboarding state round-trips through storage', async () => {
  const state = {
    completedOnboarding: true,
    jobSearchActionTypes: ['apply'],
    wellnessActionTypes: ['walk'],
  };

  await setOnboardingState(state);

  expect(await getOnboardingState()).toEqual(state);
});

test('missing onboarding state returns null', async () => {
  expect(await getOnboardingState()).toBeNull();
});

test('reminder settings round-trip through storage', async () => {
  const settings = { enabled: true, time: '09:00' };

  await setReminderSettings(settings);

  expect(await getReminderSettings()).toEqual(settings);
});

test('missing reminder settings returns null', async () => {
  expect(await getReminderSettings()).toBeNull();
});
