import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, fontFamily } from '../lib/theme';

type Props = {
  label: string;
  accentColor: string;
  done: boolean;
  note?: string;
  onToggle: () => void;
  onNoteChange: (note: string) => void;
};

export default function ChecklistItem({
  label,
  accentColor,
  done,
  note,
  onToggle,
  onNoteChange,
}: Props) {
  const [draftNote, setDraftNote] = useState(note ?? '');

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.row}
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: done }}
      >
        <View
          style={[
            styles.box,
            { borderColor: accentColor },
            done && { backgroundColor: accentColor },
          ]}
        >
          {done && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={styles.label}>{label}</Text>
      </Pressable>
      <TextInput
        style={styles.noteInput}
        placeholder="Add a note (optional)"
        placeholderTextColor={colors.secondaryText}
        value={draftNote}
        onChangeText={setDraftNote}
        onEndEditing={() => onNoteChange(draftNote)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  box: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: colors.background,
    fontSize: 16,
    fontFamily: fontFamily.medium,
  },
  label: {
    fontSize: 17,
    fontFamily: fontFamily.medium,
    color: colors.ink,
  },
  noteInput: {
    marginLeft: 38,
    fontSize: 14,
    fontFamily: fontFamily.regular,
    color: colors.ink,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 4,
  },
});
