import { StyleSheet, Text, View } from 'react-native';
import { colors, fontFamily } from '../lib/theme';
import type { GridDay } from '../lib/streak';

const STATUS_COLOR: Record<GridDay['status'], string> = {
  full: colors.success,
  partial: colors.gridPartial,
  empty: colors.gridEmpty,
};

type Props = {
  days: GridDay[];
};

export default function WeekGlance({ days }: Props) {
  const hasHistory = days.some((day) => day.status !== 'empty');

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {days.map((day) => (
          <View
            key={day.date}
            style={[styles.dot, { backgroundColor: STATUS_COLOR[day.status] }]}
          />
        ))}
      </View>
      {!hasHistory && <Text style={styles.hint}>Your week fills in as you go.</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 6,
  },
  hint: {
    fontSize: 13,
    fontFamily: fontFamily.regular,
    color: colors.secondaryText,
  },
});
