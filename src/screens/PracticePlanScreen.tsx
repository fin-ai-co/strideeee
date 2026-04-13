import React, { useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { ActionButton } from "../components/ActionButton";
import { ChipSelector } from "../components/ChipSelector";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionCard } from "../components/SectionCard";
import { useSwingAi } from "../context/SwingAiContext";
import { CLUB_TYPES } from "../data/swingData";
import { ClubType, PracticePlan } from "../data/types";
import { appTheme } from "../utils/theme";

const formatClub = (club: ClubType) => club.toUpperCase();

export function PracticePlanScreen(): JSX.Element {
  const { selectedClub, setSelectedClub, missSummary, generatePlan } = useSwingAi();
  const [plan, setPlan] = useState<PracticePlan | null>(null);
  const defaultFocus = useMemo(() => missSummary.primaryMiss ?? "slice", [missSummary.primaryMiss]);

  return (
    <ScreenContainer
      title="Practice Plan"
      subtitle="Get a clean weekly structure built for your current miss pattern."
    >
      <SectionCard>
        <ChipSelector
          label="Practice Club"
          options={CLUB_TYPES}
          value={selectedClub}
          onChange={(club) => setSelectedClub(club)}
          formatLabel={formatClub}
        />
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Primary miss trend</Text>
          <Text style={styles.metaValue}>{defaultFocus.toUpperCase()}</Text>
        </View>
        <ActionButton
          title={plan ? "Regenerate Plan" : "Generate Weekly Plan"}
          onPress={() => setPlan(generatePlan())}
        />
      </SectionCard>

      {plan ? (
        <SectionCard title={plan.title}>
          <Text style={styles.objective}>{plan.objective}</Text>
          {plan.days.map((day) => (
            <View key={day.day} style={styles.dayCard}>
              <Text style={styles.dayTitle}>{day.day.toUpperCase()}</Text>
              <Text style={styles.dayObjective}>{day.objective}</Text>
              {day.drills.map((drill) => (
                <View style={styles.drillRow} key={`${day.day}-${drill.name}`}>
                  <Text style={styles.dot}>•</Text>
                  <View style={styles.drillTextWrap}>
                    <Text style={styles.drillName}>{drill.name}</Text>
                    <Text style={styles.drillRep}>{drill.reps}</Text>
                  </View>
                </View>
              ))}
            </View>
          ))}
        </SectionCard>
      ) : (
        <SectionCard>
          <Text style={styles.placeholder}>
            Your plan will include short drills, reps, and a clear week structure so you know exactly
            what to do each session.
          </Text>
        </SectionCard>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: appTheme.spacing.sm
  },
  metaLabel: {
    color: appTheme.colors.textMuted,
    fontSize: 12,
    letterSpacing: 0.6,
    textTransform: "uppercase"
  },
  metaValue: {
    color: appTheme.colors.text,
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.4
  },
  objective: {
    color: appTheme.colors.textMuted,
    fontSize: 14,
    lineHeight: 20
  },
  dayCard: {
    borderRadius: appTheme.radius.md,
    borderWidth: 1,
    borderColor: appTheme.colors.border,
    backgroundColor: appTheme.colors.surface,
    padding: appTheme.spacing.md,
    gap: appTheme.spacing.xs
  },
  dayTitle: {
    color: appTheme.colors.text,
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.8
  },
  dayObjective: {
    color: appTheme.colors.textMuted,
    fontSize: 14,
    marginBottom: appTheme.spacing.xs
  },
  drillRow: {
    flexDirection: "row",
    gap: appTheme.spacing.xs,
    alignItems: "flex-start"
  },
  dot: {
    color: appTheme.colors.text,
    fontSize: 14,
    lineHeight: 20
  },
  drillTextWrap: {
    flex: 1
  },
  drillName: {
    color: appTheme.colors.text,
    fontSize: 14,
    fontWeight: "600"
  },
  drillRep: {
    color: appTheme.colors.textMuted,
    fontSize: 13
  },
  placeholder: {
    color: appTheme.colors.textMuted,
    fontSize: 14,
    lineHeight: 20
  }
});
