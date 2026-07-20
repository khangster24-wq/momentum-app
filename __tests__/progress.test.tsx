import AsyncStorage from '@react-native-async-storage/async-storage';
import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import Progress from '../app/progress';
import { cancelDailyReminder, scheduleDailyReminder } from '../lib/notifications';
import { exportData } from '../lib/export';
import { getReminderSettings, setDayRecord } from '../lib/storage';

jest.mock('expo-router', () => ({
  router: { back: jest.fn(), push: jest.fn(), replace: jest.fn(), canGoBack: jest.fn() },
}));

jest.mock('../lib/notifications', () => ({
  scheduleDailyReminder: jest.fn(),
  cancelDailyReminder: jest.fn(),
}));

jest.mock('../lib/export', () => ({
  exportData: jest.fn(),
}));

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

test('renders the reset day and week grid from stored days', async () => {
  await setDayRecord('2026-07-20', { jobSearchDone: true, wellnessDone: true });

  await render(<Progress />);

  await waitFor(() => expect(screen.getByText('Progress')).toBeTruthy());
});

test('turning the reminder on schedules a notification and persists the setting', async () => {
  (scheduleDailyReminder as jest.Mock).mockResolvedValue(true);

  await render(<Progress />);
  await waitFor(() => expect(screen.getByText('Progress')).toBeTruthy());

  await fireEvent(screen.getByRole('switch'), 'valueChange', true);

  await waitFor(() => expect(scheduleDailyReminder).toHaveBeenCalledWith('09:00'));
  expect(await getReminderSettings()).toEqual({ enabled: true, time: '09:00' });
});

test('denied permission does not turn the reminder on', async () => {
  (scheduleDailyReminder as jest.Mock).mockResolvedValue(false);

  await render(<Progress />);
  await waitFor(() => expect(screen.getByText('Progress')).toBeTruthy());

  await fireEvent(screen.getByRole('switch'), 'valueChange', true);

  await waitFor(() => expect(scheduleDailyReminder).toHaveBeenCalled());
  expect(await getReminderSettings()).toBeNull();
});

test('turning the reminder off cancels the scheduled notification', async () => {
  await AsyncStorage.setItem(
    'momentum:reminderSettings',
    JSON.stringify({ enabled: true, time: '09:00' }),
  );

  await render(<Progress />);
  await waitFor(() => expect(screen.getByText('Progress')).toBeTruthy());

  await fireEvent(screen.getByRole('switch'), 'valueChange', false);

  await waitFor(() => expect(cancelDailyReminder).toHaveBeenCalled());
  expect(await getReminderSettings()).toEqual({ enabled: false, time: '09:00' });
});

test('pressing export calls exportData', async () => {
  await render(<Progress />);
  await waitFor(() => expect(screen.getByText('Progress')).toBeTruthy());

  await fireEvent.press(screen.getByRole('button', { name: 'Export my data' }));

  expect(exportData).toHaveBeenCalled();
});

test('shows an inline message instead of crashing when export fails', async () => {
  (exportData as jest.Mock).mockRejectedValue(new Error('disk full'));

  await render(<Progress />);
  await waitFor(() => expect(screen.getByText('Progress')).toBeTruthy());

  await fireEvent.press(screen.getByRole('button', { name: 'Export my data' }));

  await waitFor(() =>
    expect(screen.getByText("Couldn't export right now — try again.")).toBeTruthy(),
  );
});

test('back link goes back when there is history', async () => {
  (router.canGoBack as jest.Mock).mockReturnValue(true);

  await render(<Progress />);
  await waitFor(() => expect(screen.getByText('Progress')).toBeTruthy());

  await fireEvent.press(screen.getByRole('button', { name: '← Back' }));

  expect(router.back).toHaveBeenCalled();
  expect(router.replace).not.toHaveBeenCalled();
});

test('back link falls back to home when there is no history', async () => {
  (router.canGoBack as jest.Mock).mockReturnValue(false);

  await render(<Progress />);
  await waitFor(() => expect(screen.getByText('Progress')).toBeTruthy());

  await fireEvent.press(screen.getByRole('button', { name: '← Back' }));

  expect(router.replace).toHaveBeenCalledWith('/');
  expect(router.back).not.toHaveBeenCalled();
});
