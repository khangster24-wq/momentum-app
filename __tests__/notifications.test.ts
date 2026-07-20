import * as Notifications from 'expo-notifications';
import { cancelDailyReminder, scheduleDailyReminder } from '../lib/notifications';

jest.mock('expo-notifications', () => ({
  requestPermissionsAsync: jest.fn(),
  cancelAllScheduledNotificationsAsync: jest.fn(),
  scheduleNotificationAsync: jest.fn(),
  SchedulableTriggerInputTypes: { DAILY: 'daily' },
}));

beforeEach(() => {
  jest.clearAllMocks();
});

test('schedules a daily trigger at the given time when permission is granted', async () => {
  (Notifications.requestPermissionsAsync as jest.Mock).mockResolvedValue({ status: 'granted' });

  const granted = await scheduleDailyReminder('08:30');

  expect(granted).toBe(true);
  expect(Notifications.cancelAllScheduledNotificationsAsync).toHaveBeenCalled();
  expect(Notifications.scheduleNotificationAsync).toHaveBeenCalledWith(
    expect.objectContaining({
      trigger: { type: 'daily', hour: 8, minute: 30 },
    }),
  );
});

test('does not schedule anything when permission is denied', async () => {
  (Notifications.requestPermissionsAsync as jest.Mock).mockResolvedValue({ status: 'denied' });

  const granted = await scheduleDailyReminder('08:30');

  expect(granted).toBe(false);
  expect(Notifications.scheduleNotificationAsync).not.toHaveBeenCalled();
});

test('cancelDailyReminder cancels all scheduled notifications', async () => {
  await cancelDailyReminder();

  expect(Notifications.cancelAllScheduledNotificationsAsync).toHaveBeenCalled();
});
