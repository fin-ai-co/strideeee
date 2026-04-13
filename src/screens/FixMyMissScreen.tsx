import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSwingAi } from "../context/SwingAiContext";
import { CLUB_TYPES, MISS_TYPES, labelMiss } from "../data/swingData";
import { ActionButton } from "../components/ActionButton";
import { ChipSelector } from "../components/ChipSelector";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionCard } from "../components/SectionCard";
import { appTheme } from "../utils/theme";

export function FixMyMissScreen(): JSX.Element {
  const {
    selectedMiss,
    selectedClub,
    coaching,
    stillMissingCount,
    setSelectedMiss,
    setSelectedClub,
    addMissLog,
    triggerStillMissing
  } = useSwingAi();

  return (
    <ScreenContainer
      title="Swing AI"
      subtitle="Fix your miss with simple coaching that explains why."
      scrollable
    >
      <SectionCard title="Fix My Miss">
        <ChipSelector
          label="Common miss"
          options={MISS_TYPES}
          value={selectedMiss}
          onChange={setSelectedMiss}
          formatLabel={(v) => labelMiss(v)}
        />
        <View style={styles.spacing} />
        <ChipSelector
          label="Club"
          options={CLUB_TYPES}
          value={selectedClub}
          onChange={setSelectedClub}
          formatLabel={(v) => v.toUpperCase()}
        />
      </SectionCard>

      <SectionCard title="Diagnosis">
        <Text style={styles.body}>{coaching.diagnosis}</Text>
      </SectionCard>

      <SectionCard title="Root Cause">
        <Text style={styles.body}>{coaching.cause}</Text>
      </SectionCard>

      <SectionCard title="Your Smart Drills">
        {coaching.drills.map((drill) => (
          <View key={drill.id} style={styles.drillItem}>
            <Text style={styles.drillTitle}>{drill.title}</Text>
            <Text style={styles.body}>{drill.howTo}</Text>
            <Text style={styles.reps}>{drill.reps}</Text>
          </View>
        ))}
      </SectionCard>

      <SectionCard title="Feel Cue">
        <Text style={styles.body}>{coaching.feelCue}</Text>
      </SectionCard>

      <ActionButton
        title="Log This Miss"
        subtitle={`${labelMiss(selectedMiss)} • ${selectedClub.toUpperCase()}`}
        onPress={() => addMissLog(selectedMiss, selectedClub)}
      />

      <ActionButton
        title="Still having this issue?"
        subtitle={stillMissingCount > 0 ? `Refined ${stillMissingCount}x` : "Get an alternate diagnosis and drills"}
        onPress={triggerStillMissing}
        variant="secondary"
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  body: {
    ...appTheme.typography.body,
    color: appTheme.colors.text
  },
  spacing: {
    height: appTheme.spacing.sm
  },
  drillItem: {
    borderWidth: 1,
    borderColor: appTheme.colors.border,
    borderRadius: appTheme.radius.sm,
    padding: appTheme.spacing.sm,
    backgroundColor: appTheme.colors.surface,
    gap: 6
  },
  drillTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: appTheme.colors.text
  },
  reps: {
    ...appTheme.typography.caption,
    color: appTheme.colors.textMuted,
    textTransform: "uppercase"
  }
});
