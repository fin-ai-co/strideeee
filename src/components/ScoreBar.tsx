import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { appTheme } from "../utils/theme";

interface ScoreBarProps {
  label: string;
  score?: number;
  value?: number;
}

export const ScoreBar = ({ label, score, value }: ScoreBarProps): JSX.Element => {
  const resolved = score ?? value ?? 0;
  const width = Math.max(5, Math.min(100, resolved));

  return (
    <View style={styles.wrap}>
      <View style={styles.top}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.score}>{resolved}</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${width}%` }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    gap: 6
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  label: {
    color: appTheme.colors.textMuted,
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.9
  },
  score: {
    color: appTheme.colors.text,
    fontSize: 14,
    fontWeight: "700"
  },
  track: {
    backgroundColor: appTheme.colors.chartTrack,
    height: 8,
    borderRadius: 99,
    overflow: "hidden"
  },
  fill: {
    backgroundColor: appTheme.colors.text,
    height: "100%"
  }
});
