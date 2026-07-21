import { StyleSheet, Text, View } from 'react-native';
import { getWeekdayLabel } from '../lib/date';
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

export default function WeeklyGrid({ days }: Props) {
  const hasHistory = days.some((day) => day.status !== 'empty');

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {days.map((day) => (
          <View key={day.date} style={styles.column}>
            <Text style={styles.label}>{getWeekdayLabel(day.date)}</Text>
            <View style={[styles.cell, { backgroundColor: STATUS_COLOR[day.status] }]} />
          </View>
        ))}
      </View>
      {!hasHistory && <Text style={styles.hint}>Your week fills in as you go.</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: {
    alignItems: 'center',
    gap: 6,
  },
  label: {
    fontSize: 12,
    fontFamily: fontFamily.regular,
    color: colors.secondaryText,
  },
  cell: {
    width: 32,
    height: 32,
    borderRadius: 8,
  },
  hint: {
    fontSize: 13,
    fontFamily: fontFamily.regular,
    color: colors.secondaryText,
  },
});
