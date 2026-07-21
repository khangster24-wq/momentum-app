import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import ReminderTimePicker from '../components/ReminderTimePicker';
import WeeklyGrid from '../components/WeeklyGrid';
import { exportData } from '../lib/export';
import { scheduleDailyReminder, cancelDailyReminder } from '../lib/notifications';
import { getDayGrid, getResetDay } from '../lib/streak';
import { colors, fontFamily } from '../lib/theme';
import {
  getDays,
  getReminderSettings,
  setReminderSettings,
  type DaysMap,
  type ReminderSettings,
} from '../lib/storage';

const DEFAULT_REMINDER: ReminderSettings = { enabled: false, time: '09:00' };

export default function Progress() {
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState<DaysMap>({});
  const [reminder, setReminder] = useState<ReminderSettings>(DEFAULT_REMINDER);
  const [exportError, setExportError] = useState(false);

  useEffect(() => {
    Promise.all([getDays(), getReminderSettings()]).then(([storedDays, storedReminder]) => {
      setDays(storedDays);
      setReminder(storedReminder ?? DEFAULT_REMINDER);
      setLoading(false);
    });
  }, []);

  async function handleToggleReminder(enabled: boolean) {
    if (enabled) {
      const granted = await scheduleDailyReminder(reminder.time);
      if (!granted) return;
    } else {
      await cancelDailyReminder();
    }
    const next = { ...reminder, enabled };
    setReminder(next);
    await setReminderSettings(next);
  }

  async function handleTimeChange(time: string) {
    const next = { ...reminder, time };
    setReminder(next);
    await setReminderSettings(next);
    if (next.enabled) {
      await scheduleDailyReminder(time);
    }
  }

  async function handleExport() {
    setExportError(false);
    try {
      await exportData();
    } catch {
      setExportError(true);
    }
  }

  if (loading) {
    return (
      <View style={[styles.screen, styles.centered]}>
        <ActivityIndicator color={colors.secondaryText} />
      </View>
    );
  }

  const resetDay = getResetDay(days);
  const weekGrid = getDayGrid(days, 7);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Pressable
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        accessibilityRole="button"
      >
        <Text style={styles.backLink}>&larr; Back</Text>
      </Pressable>

      <Text style={styles.title}>Progress</Text>
      <Text style={styles.resetDay}>Day {resetDay} of your reset</Text>

      <WeeklyGrid days={weekGrid} />

      <View style={styles.settings}>
        <ReminderTimePicker
          enabled={reminder.enabled}
          time={reminder.time}
          onToggle={handleToggleReminder}
          onTimeChange={handleTimeChange}
        />

        <Pressable style={styles.exportButton} onPress={handleExport} accessibilityRole="button">
          <Text style={styles.exportButtonText}>Export my data</Text>
        </Pressable>
        {exportError && (
          <Text style={styles.exportError}>Couldn&apos;t export right now &mdash; try again.</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    padding: 24,
    paddingTop: 64,
    gap: 24,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  backLink: {
    fontSize: 15,
    fontFamily: fontFamily.medium,
    color: colors.primary,
  },
  title: {
    fontSize: 24,
    fontFamily: fontFamily.medium,
    color: colors.ink,
  },
  resetDay: {
    fontSize: 17,
    fontFamily: fontFamily.medium,
    color: colors.ink,
    marginTop: -12,
  },
  settings: {
    marginTop: 12,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: 16,
  },
  exportButton: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  exportError: {
    fontSize: 13,
    fontFamily: fontFamily.regular,
    color: colors.danger,
  },
  exportButtonText: {
    color: colors.primary,
    fontSize: 15,
    fontFamily: fontFamily.medium,
  },
});
