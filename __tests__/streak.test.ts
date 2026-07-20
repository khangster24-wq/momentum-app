import { calculateStreak, getDayGrid, getDayStatus, getResetDay } from '../lib/streak';
import type { DaysMap } from '../lib/storage';

test('getDayStatus classifies full, partial, and empty days', () => {
  expect(getDayStatus({ jobSearchDone: true, wellnessDone: true })).toBe('full');
  expect(getDayStatus({ jobSearchDone: true, wellnessDone: false })).toBe('partial');
  expect(getDayStatus({ jobSearchDone: false, wellnessDone: false })).toBe('empty');
  expect(getDayStatus(undefined)).toBe('empty');
});

test('calculateStreak counts consecutive full days ending today', () => {
  const days: DaysMap = {
    '2026-01-08': { jobSearchDone: true, wellnessDone: true },
    '2026-01-09': { jobSearchDone: true, wellnessDone: true },
    '2026-01-10': { jobSearchDone: true, wellnessDone: true },
  };

  expect(calculateStreak(days, '2026-01-10')).toBe(3);
});

test('calculateStreak does not break on an incomplete today, counts from yesterday', () => {
  const days: DaysMap = {
    '2026-01-09': { jobSearchDone: true, wellnessDone: true },
    '2026-01-10': { jobSearchDone: true, wellnessDone: false },
  };

  expect(calculateStreak(days, '2026-01-10')).toBe(1);
});

test('calculateStreak resets after a genuinely missed day', () => {
  const days: DaysMap = {
    '2026-01-08': { jobSearchDone: true, wellnessDone: true },
    '2026-01-09': { jobSearchDone: false, wellnessDone: false },
    '2026-01-10': { jobSearchDone: true, wellnessDone: true },
  };

  expect(calculateStreak(days, '2026-01-10')).toBe(1);
});

test('calculateStreak is 0 with no history', () => {
  expect(calculateStreak({}, '2026-01-10')).toBe(0);
});

test('getResetDay shows Day 1 on a fresh start, not yet completed today', () => {
  expect(getResetDay({}, '2026-01-10')).toBe(1);
});

test('getResetDay shows Day 1 when today is the first ever completed day', () => {
  const days: DaysMap = {
    '2026-01-10': { jobSearchDone: true, wellnessDone: true },
  };

  expect(getResetDay(days, '2026-01-10')).toBe(1);
});

test('getResetDay counts today as the in-progress Nth day of an ongoing streak', () => {
  const days: DaysMap = {
    '2026-01-08': { jobSearchDone: true, wellnessDone: true },
    '2026-01-09': { jobSearchDone: true, wellnessDone: true },
  };

  expect(getResetDay(days, '2026-01-10')).toBe(3);
});

test('getDayGrid returns n days oldest to newest with statuses', () => {
  const days: DaysMap = {
    '2026-01-09': { jobSearchDone: true, wellnessDone: true },
    '2026-01-10': { jobSearchDone: true, wellnessDone: false },
  };

  expect(getDayGrid(days, 3, '2026-01-10')).toEqual([
    { date: '2026-01-08', status: 'empty' },
    { date: '2026-01-09', status: 'full' },
    { date: '2026-01-10', status: 'partial' },
  ]);
});
