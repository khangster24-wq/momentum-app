import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { dateToTime, formatTimeLabel, timeToDate } from '../lib/date';

type Props = {
  enabled: boolean;
  time: string;
  onToggle: (enabled: boolean) => void;
  onTimeChange: (time: string) => void;
};

export default function ReminderTimePicker({ enabled, time, onToggle, onTimeChange }: Props) {
  const [showTimePicker, setShowTimePicker] = useState(false);

  function handleValueChange(_event: unknown, date: Date) {
    if (Platform.OS === 'android') {
      setShowTimePicker(false);
    }
    onTimeChange(dateToTime(date));
  }

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.textGroup}>
          <Text style={styles.label}>Daily reminder</Text>
          <Text style={styles.hint}>Optional &mdash; you can change this anytime.</Text>
        </View>
        <Switch value={enabled} onValueChange={onToggle} />
      </View>

      {enabled && (
        <Pressable
          style={styles.timeButton}
          onPress={() => setShowTimePicker(true)}
          accessibilityRole="button"
        >
          <Text style={styles.timeButtonText}>{formatTimeLabel(time)}</Text>
        </Pressable>
      )}

      {enabled && (showTimePicker || Platform.OS === 'ios') && (
        <DateTimePicker
          value={timeToDate(time)}
          mode="time"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onValueChange={handleValueChange}
          onDismiss={() => setShowTimePicker(false)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textGroup: {
    flex: 1,
    gap: 2,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  hint: {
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
});
