import { addDays, getLastNDays, getTodayKey } from './date';
import type { DayRecord, DaysMap } from './storage';

export type DayStatus = 'full' | 'partial' | 'empty';

export function getDayStatus(record: DayRecord | undefined): DayStatus {
  if (!record) return 'empty';
  if (record.jobSearchDone && record.wellnessDone) return 'full';
  if (record.jobSearchDone || record.wellnessDone) return 'partial';
  return 'empty';
}

// Consecutive "full" days ending at `today`. If today isn't full yet, it's
// still in progress and doesn't break the streak — counting starts from
// yesterday instead, so an incomplete "today" never zeroes out the display.
export function calculateStreak(days: DaysMap, today: string = getTodayKey()): number {
  let cursor = getDayStatus(days[today]) === 'full' ? today : addDays(today, -1);
  let streak = 0;
  while (getDayStatus(days[cursor]) === 'full') {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

// The "Day N of your reset" number: N includes today once today is complete,
// or counts today as the in-progress Nth day while it isn't complete yet.
export function getResetDay(days: DaysMap, today: string = getTodayKey()): number {
  const streak = calculateStreak(days, today);
  return getDayStatus(days[today]) === 'full' ? streak : streak + 1;
}

export type GridDay = { date: string; status: DayStatus };

// Last `n` days ending at `endDateKey`, oldest to newest.
export function getDayGrid(
  days: DaysMap,
  n: number,
  endDateKey: string = getTodayKey(),
): GridDay[] {
  return getLastNDays(n, endDateKey).map((date) => ({ date, status: getDayStatus(days[date]) }));
}
