import AsyncStorage from '@react-native-async-storage/async-storage';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { router } from 'expo-router';
import Onboarding from '../app/onboarding';
import { getOnboardingState, getReminderSettings } from '../lib/storage';

jest.mock('expo-router', () => ({
  router: { replace: jest.fn() },
}));

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

test('requires at least one job-search and one wellness action before continuing', async () => {
  await render(<Onboarding />);

  const continueButton = screen.getByRole('button', { name: 'Get started' });
  expect(continueButton.props.accessibilityState?.disabled).toBe(true);

  await fireEvent.press(screen.getByText('Send an application'));
  await fireEvent.press(screen.getByText('Walk'));

  expect(continueButton.props.accessibilityState?.disabled).toBeFalsy();
});

test('saves onboarding and reminder state, then navigates home', async () => {
  await render(<Onboarding />);

  await fireEvent.press(screen.getByText('Send an application'));
  await fireEvent.press(screen.getByText('Walk'));

  const continueButton = screen.getByRole('button', { name: 'Get started' });
  expect(continueButton.props.accessibilityState?.disabled).toBeFalsy();

  await fireEvent.press(continueButton);

  expect(router.replace).toHaveBeenCalledWith('/');
  expect(await getOnboardingState()).toEqual({
    completedOnboarding: true,
    jobSearchActionTypes: ['Send an application'],
    wellnessActionTypes: ['Walk'],
  });
  expect(await getReminderSettings()).toEqual({ enabled: false, time: '09:00' });
});
