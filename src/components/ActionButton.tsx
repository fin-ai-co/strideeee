import React from "react";
import { Pressable, StyleSheet, Text, View, ViewStyle } from "react-native";
import { appTheme } from "../utils/theme";

type Props = {
  label?: string;
  title?: string;
  subtitle?: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  secondary?: boolean;
  compact?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
};

export function ActionButton({
  label,
  title,
  subtitle,
  onPress,
  variant = "primary",
  secondary,
  compact,
  fullWidth,
  style
}: Props): JSX.Element {
  const resolvedVariant = secondary ? "secondary" : variant;
  const copy = title ?? label ?? "Action";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        resolvedVariant === "primary" ? styles.primary : styles.secondary,
        compact && styles.compact,
        fullWidth && styles.fullWidth,
        pressed && styles.pressed,
        style
      ]}
    >
      <View style={styles.copyWrap}>
        <Text style={[styles.text, resolvedVariant === "secondary" && styles.secondaryText]}>{copy}</Text>
        {subtitle ? (
          <Text
            style={[styles.subtitle, resolvedVariant === "secondary" ? styles.secondarySubtitle : styles.primarySubtitle]}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: appTheme.radius.md,
    paddingVertical: appTheme.spacing.md,
    paddingHorizontal: appTheme.spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1
  },
  compact: {
    paddingVertical: appTheme.spacing.sm,
    paddingHorizontal: appTheme.spacing.md
  },
  fullWidth: {
    width: "100%"
  },
  primary: {
    backgroundColor: appTheme.colors.text,
    borderColor: appTheme.colors.text
  },
  secondary: {
    backgroundColor: appTheme.colors.surface,
    borderColor: appTheme.colors.border
  },
  copyWrap: {
    alignItems: "center",
    gap: 4
  },
  text: {
    color: appTheme.colors.background,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.7
  },
  subtitle: {
    ...appTheme.typography.caption,
    textTransform: "uppercase",
    letterSpacing: 0.5
  },
  primarySubtitle: {
    color: "#3a3a3a"
  },
  secondarySubtitle: {
    color: appTheme.colors.textMuted
  },
  secondaryText: {
    color: appTheme.colors.text
  },
  pressed: {
    opacity: 0.82
  }
});
