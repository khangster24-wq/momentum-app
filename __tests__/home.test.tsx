import AsyncStorage from '@react-native-async-storage/async-storage';
import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import Home from '../app/index';
import { getTodayKey } from '../lib/date';
import { getDays, setOnboardingState } from '../lib/storage';

jest.mock('expo-router', () => ({
  router: { replace: jest.fn() },
}));

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

test('redirects to onboarding when onboarding is not complete', async () => {
  await render(<Home />);

  await waitFor(() => expect(router.replace).toHaveBeenCalledWith('/onboarding'));
});

test('renders Day 1 of your reset for a fresh, unstarted day', async () => {
  await setOnboardingState({
    completedOnboarding: true,
    jobSearchActionTypes: ['Send an application'],
    wellnessActionTypes: ['Walk'],
  });

  await render(<Home />);

  await waitFor(() => expect(screen.getByText('Day 1 of your reset')).toBeTruthy());
  expect(router.replace).not.toHaveBeenCalled();
});

test('checking both boxes persists the day record and updates the reset day', async () => {
  await setOnboardingState({
    completedOnboarding: true,
    jobSearchActionTypes: ['Send an application'],
    wellnessActionTypes: ['Walk'],
  });

  await render(<Home />);
  await waitFor(() => expect(screen.getByText('Day 1 of your reset')).toBeTruthy());

  await fireEvent.press(screen.getByRole('checkbox', { name: 'Job-search action' }));
  await fireEvent.press(screen.getByRole('checkbox', { name: 'Wellness action' }));

  const todayKey = getTodayKey();
  await waitFor(async () => {
    const days = await getDays();
    expect(days[todayKey]).toEqual({
      jobSearchDone: true,
      wellnessDone: true,
      jobSearchNote: '',
      wellnessNote: '',
    });
  });
});
