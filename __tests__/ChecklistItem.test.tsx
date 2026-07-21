import { render, screen } from '@testing-library/react-native';
import ChecklistItem from '../components/ChecklistItem';

const ACCENT = '#7B7FA6';

// The checkbox `Pressable` renders a box View and a checkmark Text as its
// rendered children — grab the box's own style so we can assert accentColor
// made it onto the actual host node instead of just the component's props.
function getCheckboxBoxStyle(checkbox: ReturnType<typeof screen.getByRole>) {
  const box = checkbox.toJSON()!.children![0];
  if (typeof box === 'string') throw new Error('expected the checkbox box View, got text');
  return [].concat(box.props.style as never);
}

test('applies the accentColor to the checkbox border when not done', async () => {
  await render(
    <ChecklistItem
      label="Send an application"
      accentColor={ACCENT}
      done={false}
      onToggle={jest.fn()}
      onNoteChange={jest.fn()}
    />,
  );

  const checkbox = screen.getByRole('checkbox');
  const flattenedStyle = getCheckboxBoxStyle(checkbox);

  expect(flattenedStyle).toContainEqual(expect.objectContaining({ borderColor: ACCENT }));
});

test('applies the accentColor as the checkbox fill once done', async () => {
  await render(
    <ChecklistItem
      label="Send an application"
      accentColor={ACCENT}
      done={true}
      onToggle={jest.fn()}
      onNoteChange={jest.fn()}
    />,
  );

  const checkbox = screen.getByRole('checkbox');
  expect(checkbox.props.accessibilityState).toEqual({ checked: true });

  const flattenedStyle = getCheckboxBoxStyle(checkbox);

  expect(flattenedStyle).toContainEqual(expect.objectContaining({ backgroundColor: ACCENT }));
});
