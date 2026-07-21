import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import ChecklistItem from '../components/ChecklistItem';
import WeekGlance from '../components/WeekGlance';
import { getTodayKey } from '../lib/date';
import { getDayGrid, getResetDay } from '../lib/streak';
import { colors, fontFamily } from '../lib/theme';
import { getDays, getOnboardingState, setDayRecord, type DayRecord } from '../lib/storage';

const EMPTY_RECORD: DayRecord = {
  jobSearchDone: false,
  wellnessDone: false,
  jobSearchNote: '',
  wellnessNote: '',
};

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [today] = useState(getTodayKey());
  const [record, setRecord] = useState<DayRecord>(EMPTY_RECORD);
  const [priorDays, setPriorDays] = useState<Record<string, DayRecord>>({});

  useEffect(() => {
    getOnboardingState().then(async (state) => {
      if (!state?.completedOnboarding) {
        router.replace('/onboarding');
        return;
      }
      const days = await getDays();
      setPriorDays(days);
      setRecord(days[today] ?? EMPTY_RECORD);
      setLoading(false);
    });
  }, [today]);

  const allDays = useMemo(() => ({ ...priorDays, [today]: record }), [priorDays, record, today]);
  const resetDay = useMemo(() => getResetDay(allDays, today), [allDays, today]);
  const weekGrid = useMemo(() => getDayGrid(allDays, 7, today), [allDays, today]);

  function persist(nextRecord: DayRecord) {
    setRecord(nextRecord);
    setDayRecord(today, nextRecord);
  }

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator color={colors.secondaryText} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.streak}>Day {resetDay} of your reset</Text>
        <Pressable onPress={() => router.push('/progress')} accessibilityRole="button">
          <Text style={styles.progressLink}>Progress</Text>
        </Pressable>
      </View>
      <WeekGlance days={weekGrid} />

      <View style={styles.checklist}>
        <ChecklistItem
          label="Job-search action"
          accentColor={colors.jobSearch}
          done={record.jobSearchDone}
          note={record.jobSearchNote}
          onToggle={() => persist({ ...record, jobSearchDone: !record.jobSearchDone })}
          onNoteChange={(note) => persist({ ...record, jobSearchNote: note })}
        />
        <ChecklistItem
          label="Wellness action"
          accentColor={colors.wellness}
          done={record.wellnessDone}
          note={record.wellnessNote}
          onToggle={() => persist({ ...record, wellnessDone: !record.wellnessDone })}
          onNoteChange={(note) => persist({ ...record, wellnessNote: note })}
        />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 80,
    paddingHorizontal: 24,
    gap: 24,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  streak: {
    fontSize: 22,
    fontFamily: fontFamily.medium,
    color: colors.ink,
  },
  progressLink: {
    fontSize: 15,
    fontFamily: fontFamily.medium,
    color: colors.primary,
  },
  checklist: {
    gap: 28,
  },
});
