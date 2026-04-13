import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { appTheme } from "../utils/theme";

type ChipSelectorProps<T extends string> = {
  label: string;
  options: T[];
  value: T;
  onChange: (next: T) => void;
  formatLabel?: (value: T) => string;
};

export function ChipSelector<T extends string>({
  label,
  options,
  value,
  onChange,
  formatLabel
}: ChipSelectorProps<T>): JSX.Element {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        {options.map((option) => {
          const selected = option === value;
          return (
            <Pressable
              key={option}
              onPress={() => onChange(option)}
              style={[styles.chip, selected && styles.chipSelected]}
            >
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                {formatLabel ? formatLabel(option) : option}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: appTheme.spacing.sm
  },
  label: {
    ...appTheme.typography.caption,
    color: appTheme.colors.textMuted,
    textTransform: "uppercase"
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: appTheme.spacing.sm
  },
  chip: {
    backgroundColor: appTheme.colors.surface,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: appTheme.colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8
  },
  chipSelected: {
    backgroundColor: appTheme.colors.text
  },
  chipText: {
    fontSize: 13,
    color: appTheme.colors.text,
    fontWeight: "600",
    textTransform: "capitalize"
  },
  chipTextSelected: {
    color: appTheme.colors.background
  }
});
