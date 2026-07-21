import { render, screen } from '@testing-library/react-native';
import SelectableChipGroup from '../components/SelectableChipGroup';

const ACCENT = '#7B7FA6';

test('applies the accentColor to a selected chip border', async () => {
  await render(
    <SelectableChipGroup
      options={['Send an application', 'Update resume']}
      selected={['Send an application']}
      accentColor={ACCENT}
      onToggle={jest.fn()}
    />,
  );

  const selectedChip = screen.getByRole('checkbox', { name: 'Send an application' });
  expect(selectedChip.props.accessibilityState).toEqual({ checked: true });

  const flattenedStyle = [].concat(selectedChip.props.style);
  expect(flattenedStyle).toContainEqual(expect.objectContaining({ borderColor: ACCENT }));
});

test('does not apply the accentColor to an unselected chip', async () => {
  await render(
    <SelectableChipGroup
      options={['Send an application', 'Update resume']}
      selected={['Send an application']}
      accentColor={ACCENT}
      onToggle={jest.fn()}
    />,
  );

  const unselectedChip = screen.getByRole('checkbox', { name: 'Update resume' });
  expect(unselectedChip.props.accessibilityState).toEqual({ checked: false });

  const flattenedStyle = [].concat(unselectedChip.props.style);
  expect(flattenedStyle).not.toContainEqual(expect.objectContaining({ borderColor: ACCENT }));
});
