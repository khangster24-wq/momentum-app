import { StyleSheet, View } from 'react-native';
import type { GridDay } from '../lib/streak';

const STATUS_COLOR: Record<GridDay['status'], string> = {
  full: '#2f6f4f',
  partial: '#a8c4b4',
  empty: '#e5e5e5',
};

type Props = {
  days: GridDay[];
};

export default function WeekGlance({ days }: Props) {
  return (
    <View style={styles.container}>
      {days.map((day) => (
        <View key={day.date} style={[styles.dot, { backgroundColor: STATUS_COLOR[day.status] }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 6,
  },
});
