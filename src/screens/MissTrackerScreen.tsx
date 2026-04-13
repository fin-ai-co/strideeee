import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { ActionButton } from "../components/ActionButton";
import { ChipSelector } from "../components/ChipSelector";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionCard } from "../components/SectionCard";
import { useSwingAi } from "../context/SwingAiContext";
import { CLUB_TYPES, MISS_TYPES, labelMiss } from "../data/swingData";
import { ClubType, MissType } from "../data/types";
import { appTheme } from "../utils/theme";

export function MissTrackerScreen(): JSX.Element {
  const { missSummary, selectedMiss, selectedClub, setSelectedMiss, setSelectedClub, addMissLog } =
    useSwingAi();

  return (
    <ScreenContainer title="Miss Tracker" subtitle="Track patterns and connect misses to root causes.">
      <SectionCard title="Log New Miss">
        <ChipSelector<MissType>
          label="Miss Type"
          options={MISS_TYPES}
          value={selectedMiss}
          onChange={setSelectedMiss}
          formatLabel={labelMiss}
        />
        <ChipSelector<ClubType>
          label="Club"
          options={CLUB_TYPES}
          value={selectedClub}
          onChange={setSelectedClub}
          formatLabel={(club) => club.toUpperCase()}
        />
        <ActionButton
          label="Log Miss"
          onPress={() => addMissLog(selectedMiss, selectedClub)}
          secondary
          fullWidth
        />
      </SectionCard>

      <SectionCard title={`Pattern Summary (${missSummary.total} shots)`}>
        <Text style={styles.insight}>{missSummary.insight}</Text>
        {missSummary.breakdown.map((item) => (
          <View key={item.miss} style={styles.row}>
            <Text style={styles.miss}>{labelMiss(item.miss)}</Text>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${item.percentage}%` }]} />
            </View>
            <Text style={styles.percent}>{item.percentage}%</Text>
          </View>
        ))}
      </SectionCard>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  insight: {
    ...appTheme.typography.body,
    color: appTheme.colors.text
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: appTheme.spacing.sm
  },
  miss: {
    width: 64,
    color: appTheme.colors.text,
    fontWeight: "700",
    textTransform: "capitalize"
  },
  barTrack: {
    flex: 1,
    height: 10,
    borderRadius: 999,
    backgroundColor: appTheme.colors.chartTrack,
    overflow: "hidden"
  },
  barFill: {
    height: "100%",
    backgroundColor: appTheme.colors.text
  },
  percent: {
    width: 44,
    textAlign: "right",
    color: appTheme.colors.textMuted,
    fontWeight: "700"
  }
});
