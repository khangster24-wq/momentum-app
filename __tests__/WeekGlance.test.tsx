import { render, screen } from '@testing-library/react-native';
import WeekGlance from '../components/WeekGlance';
import type { GridDay } from '../lib/streak';

const HINT = 'Your week fills in as you go.';

function makeDays(statuses: GridDay['status'][]): GridDay[] {
  return statuses.map((status, i) => ({ date: `2026-07-1${i}`, status }));
}

test('shows the first-time hint when the whole week is empty', async () => {
  await render(
    <WeekGlance days={makeDays(['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'])} />,
  );

  expect(screen.getByText(HINT)).toBeTruthy();
});

test('hides the hint once at least one day has history', async () => {
  await render(
    <WeekGlance
      days={makeDays(['empty', 'empty', 'partial', 'empty', 'empty', 'empty', 'empty'])}
    />,
  );

  expect(screen.queryByText(HINT)).toBeNull();
});
