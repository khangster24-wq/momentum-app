import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fontFamily } from '../lib/theme';

type Props = {
  options: string[];
  selected: string[];
  accentColor: string;
  onToggle: (option: string) => void;
};

export default function SelectableChipGroup({ options, selected, accentColor, onToggle }: Props) {
  return (
    <View style={styles.container}>
      {options.map((option) => {
        const isSelected = selected.includes(option);
        return (
          <Pressable
            key={option}
            onPress={() => onToggle(option)}
            style={[
              styles.chip,
              isSelected && { borderColor: accentColor, backgroundColor: `${accentColor}1A` },
            ]}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: isSelected }}
          >
            <Text
              style={[
                styles.chipText,
                isSelected && { color: accentColor, fontFamily: fontFamily.medium },
              ]}
            >
              {option}
            </Text>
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
    borderColor: colors.border,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  chipText: {
    fontSize: 14,
    fontFamily: fontFamily.regular,
    color: colors.ink,
  },
});
