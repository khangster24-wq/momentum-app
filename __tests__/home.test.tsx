import AsyncStorage from '@react-native-async-storage/async-storage';
import { render, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import Home from '../app/index';
import { setOnboardingState } from '../lib/storage';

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

test('renders the home screen once onboarding is complete', async () => {
  await setOnboardingState({
    completedOnboarding: true,
    jobSearchActionTypes: ['Send an application'],
    wellnessActionTypes: ['Walk'],
  });

  await render(<Home />);

  await waitFor(() => expect(screen.getByText('Momentum')).toBeTruthy());
  expect(router.replace).not.toHaveBeenCalled();
});
