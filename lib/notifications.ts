import * as Notifications from 'expo-notifications';

const REMINDER_TITLE = "Today's reset";
const REMINDER_BODY = 'One job-search action, one wellness action. Small and steady.';

// Cancels any previously scheduled reminder(s) and schedules a new one at
// `time` ("HH:mm"). There is only ever one reminder in v1, so canceling
// everything before scheduling avoids needing to track notification ids.
export async function scheduleDailyReminder(time: string): Promise<boolean> {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') {
    return false;
  }

  await Notifications.cancelAllScheduledNotificationsAsync();

  const [hour, minute] = time.split(':').map(Number);
  await Notifications.scheduleNotificationAsync({
    content: { title: REMINDER_TITLE, body: REMINDER_BODY },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
    },
  });

  return true;
}

export async function cancelDailyReminder(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
