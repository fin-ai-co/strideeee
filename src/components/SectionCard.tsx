import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { appTheme } from "../utils/theme";

type SectionCardProps = {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
};

export const SectionCard = ({ title, subtitle, children }: SectionCardProps): JSX.Element => {
  return (
    <View style={styles.card}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: appTheme.colors.surface,
    borderRadius: appTheme.radius.lg,
    borderWidth: 1,
    borderColor: appTheme.colors.border,
    padding: appTheme.spacing.md,
    gap: appTheme.spacing.sm
  },
  title: {
    color: appTheme.colors.text,
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.3
  },
  subtitle: {
    color: appTheme.colors.textMuted,
    fontSize: 13,
    lineHeight: 18
  }
});
