import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { appTheme } from "../utils/theme";

type Props = {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  scrollable?: boolean;
};

export function ScreenContainer({ title, subtitle, children, scrollable = true }: Props): JSX.Element {
  const content = (
    <>
      {(title || subtitle) && (
        <View style={styles.header}>
          {title ? <Text style={styles.title}>{title}</Text> : null}
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      )}
      {children}
    </>
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      {scrollable ? (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {content}
        </ScrollView>
      ) : (
        <View style={styles.content}>{content}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: appTheme.colors.background
  },
  content: {
    paddingHorizontal: appTheme.spacing.md,
    paddingBottom: appTheme.spacing.xl
  },
  header: {
    marginTop: appTheme.spacing.sm,
    marginBottom: appTheme.spacing.lg,
    gap: appTheme.spacing.xs
  },
  title: {
    ...appTheme.typography.title,
    color: appTheme.colors.text,
    textTransform: "uppercase"
  },
  subtitle: {
    ...appTheme.typography.body,
    color: appTheme.colors.textMuted
  }
});
