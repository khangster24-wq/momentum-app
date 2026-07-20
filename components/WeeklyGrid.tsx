import { StyleSheet, Text, View } from 'react-native';
import { getWeekdayLabel } from '../lib/date';
import type { GridDay } from '../lib/streak';

const STATUS_COLOR: Record<GridDay['status'], string> = {
  full: '#2f6f4f',
  partial: '#a8c4b4',
  empty: '#e5e5e5',
};

type Props = {
  days: GridDay[];
};

export default function WeeklyGrid({ days }: Props) {
  return (
    <View style={styles.container}>
      {days.map((day) => (
        <View key={day.date} style={styles.column}>
          <Text style={styles.label}>{getWeekdayLabel(day.date)}</Text>
          <View style={[styles.cell, { backgroundColor: STATUS_COLOR[day.status] }]} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: {
    alignItems: 'center',
    gap: 6,
  },
  label: {
    fontSize: 12,
    color: '#777',
  },
  cell: {
    width: 32,
    height: 32,
    borderRadius: 8,
  },
});
