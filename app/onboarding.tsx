import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { router } from 'expo-router';
import SelectableChipGroup from '../components/SelectableChipGroup';
import { setOnboardingState, setReminderSettings } from '../lib/storage';

const JOB_SEARCH_OPTIONS = [
  'Send an application',
  'Reach out to a contact',
  'Update resume/portfolio',
  'Prep for an interview',
];

const WELLNESS_OPTIONS = ['Walk', 'Workout', 'Stretch', 'Get outside'];

const DEFAULT_REMINDER_TIME = '09:00';

function timeToDate(time: string): Date {
  const [hours, minutes] = time.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

function dateToTime(date: Date): string {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

function formatTimeLabel(time: string): string {
  const date = timeToDate(time);
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export default function Onboarding() {
  const [jobSearchTypes, setJobSearchTypes] = useState<string[]>([]);
  const [wellnessTypes, setWellnessTypes] = useState<string[]>([]);
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderTime, setReminderTime] = useState(DEFAULT_REMINDER_TIME);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const canContinue = jobSearchTypes.length > 0 && wellnessTypes.length > 0;

  function toggleJobSearchType(option: string) {
    setJobSearchTypes((current) =>
      current.includes(option) ? current.filter((o) => o !== option) : [...current, option],
    );
  }

  function toggleWellnessType(option: string) {
    setWellnessTypes((current) =>
      current.includes(option) ? current.filter((o) => o !== option) : [...current, option],
    );
  }

  function onTimeChange(event: DateTimePickerEvent, date?: Date) {
    if (Platform.OS === 'android') {
      setShowTimePicker(false);
    }
    if (event.type === 'set' && date) {
      setReminderTime(dateToTime(date));
    }
  }

  async function handleGetStarted() {
    await setOnboardingState({
      completedOnboarding: true,
      jobSearchActionTypes: jobSearchTypes,
      wellnessActionTypes: wellnessTypes,
    });
    await setReminderSettings({ enabled: reminderEnabled, time: reminderTime });
    router.replace('/');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Welcome to Momentum</Text>
      <Text style={styles.subtitle}>
        Each day, you&apos;ll check off one job-search action and one wellness action. Pick a few
        examples of each to start &mdash; you can do something different on any given day.
      </Text>

      <Text style={styles.sectionLabel}>Job-search actions</Text>
      <SelectableChipGroup
        options={JOB_SEARCH_OPTIONS}
        selected={jobSearchTypes}
        onToggle={toggleJobSearchType}
      />

      <Text style={styles.sectionLabel}>Wellness actions</Text>
      <SelectableChipGroup
        options={WELLNESS_OPTIONS}
        selected={wellnessTypes}
        onToggle={toggleWellnessType}
      />

      <View style={styles.reminderRow}>
        <View style={styles.reminderTextGroup}>
          <Text style={styles.sectionLabel}>Daily reminder</Text>
          <Text style={styles.reminderHint}>Optional &mdash; you can change this later.</Text>
        </View>
        <Switch value={reminderEnabled} onValueChange={setReminderEnabled} />
      </View>

      {reminderEnabled && (
        <Pressable
          style={styles.timeButton}
          onPress={() => setShowTimePicker(true)}
          accessibilityRole="button"
        >
          <Text style={styles.timeButtonText}>{formatTimeLabel(reminderTime)}</Text>
        </Pressable>
      )}

      {reminderEnabled && (showTimePicker || Platform.OS === 'ios') && (
        <DateTimePicker
          value={timeToDate(reminderTime)}
          mode="time"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onTimeChange}
        />
      )}

      <Pressable
        style={[styles.continueButton, !canContinue && styles.continueButtonDisabled]}
        onPress={handleGetStarted}
        disabled={!canContinue}
        accessibilityRole="button"
      >
        <Text style={styles.continueButtonText}>Get started</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 64,
    gap: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 15,
    color: '#555',
    lineHeight: 21,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  reminderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reminderTextGroup: {
    flex: 1,
    gap: 2,
  },
  reminderHint: {
    fontSize: 13,
    color: '#777',
  },
  timeButton: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#d0d0d0',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  timeButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  continueButton: {
    marginTop: 12,
    backgroundColor: '#2f6f4f',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#a8c4b4',
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
