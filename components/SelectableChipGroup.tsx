import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  options: string[];
  selected: string[];
  onToggle: (option: string) => void;
};

export default function SelectableChipGroup({ options, selected, onToggle }: Props) {
  return (
    <View style={styles.container}>
      {options.map((option) => {
        const isSelected = selected.includes(option);
        return (
          <Pressable
            key={option}
            onPress={() => onToggle(option)}
            style={[styles.chip, isSelected && styles.chipSelected]}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: isSelected }}
          >
            <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>{option}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderWidth: 1,
    borderColor: '#d0d0d0',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  chipSelected: {
    borderColor: '#2f6f4f',
    backgroundColor: '#eaf5ee',
  },
  chipText: {
    fontSize: 14,
    color: '#333',
  },
  chipTextSelected: {
    color: '#2f6f4f',
    fontWeight: '600',
  },
});
