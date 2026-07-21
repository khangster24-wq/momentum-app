import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import ReminderTimePicker from '../components/ReminderTimePicker';
import SelectableChipGroup from '../components/SelectableChipGroup';
import { colors, fontFamily } from '../lib/theme';
import { setOnboardingState, setReminderSettings } from '../lib/storage';

const JOB_SEARCH_OPTIONS = [
  'Send an application',
  'Reach out to a contact',
  'Update resume/portfolio',
  'Prep for an interview',
];

const WELLNESS_OPTIONS = ['Walk', 'Workout', 'Stretch', 'Get outside'];

const DEFAULT_REMINDER_TIME = '09:00';

export default function Onboarding() {
  const [jobSearchTypes, setJobSearchTypes] = useState<string[]>([]);
  const [wellnessTypes, setWellnessTypes] = useState<string[]>([]);
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderTime, setReminderTime] = useState(DEFAULT_REMINDER_TIME);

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
        accentColor={colors.jobSearch}
        onToggle={toggleJobSearchType}
      />

      <Text style={styles.sectionLabel}>Wellness actions</Text>
      <SelectableChipGroup
        options={WELLNESS_OPTIONS}
        selected={wellnessTypes}
        accentColor={colors.wellness}
        onToggle={toggleWellnessType}
      />

      <ReminderTimePicker
        enabled={reminderEnabled}
        time={reminderTime}
        onToggle={setReminderEnabled}
        onTimeChange={setReminderTime}
      />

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
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 24,
    fontFamily: fontFamily.medium,
    color: colors.ink,
  },
  subtitle: {
    fontSize: 15,
    fontFamily: fontFamily.regular,
    color: colors.secondaryText,
    lineHeight: 21,
  },
  sectionLabel: {
    fontSize: 16,
    fontFamily: fontFamily.medium,
    color: colors.ink,
  },
  continueButton: {
    marginTop: 12,
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: colors.primaryMuted,
  },
  continueButtonText: {
    color: colors.background,
    fontSize: 16,
    fontFamily: fontFamily.medium,
  },
});
