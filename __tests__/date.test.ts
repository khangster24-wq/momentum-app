import { formatDateKey, addDays, getLastNDays, getWeekdayLabel } from '../lib/date';

test('formatDateKey pads month and day', () => {
  expect(formatDateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
});

test('addDays moves forward and backward across month boundaries', () => {
  expect(addDays('2026-01-31', 1)).toBe('2026-02-01');
  expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
});

test('getLastNDays returns n days ending at the given date, oldest to newest', () => {
  expect(getLastNDays(7, '2026-01-10')).toEqual([
    '2026-01-04',
    '2026-01-05',
    '2026-01-06',
    '2026-01-07',
    '2026-01-08',
    '2026-01-09',
    '2026-01-10',
  ]);
});

test('getWeekdayLabel returns the short weekday name', () => {
  expect(getWeekdayLabel('2026-01-10')).toBe('Sat');
  expect(getWeekdayLabel('2026-01-04')).toBe('Sun');
});
