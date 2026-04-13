import React, { useMemo, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionCard } from "../components/SectionCard";
import { ChipSelector } from "../components/ChipSelector";
import { ActionButton } from "../components/ActionButton";
import { ScoreBar } from "../components/ScoreBar";
import { CLUB_TYPES, labelMiss } from "../data/swingData";
import { ClubType } from "../data/types";
import { appTheme } from "../utils/theme";
import { useSwingAi } from "../context/SwingAiContext";
import { rankIssuesForDisplay } from "../utils/coachEngine";

export function SwingUploadScreen(): JSX.Element {
  const { selectedClub, setSelectedClub, selectedMiss, analyzeSwingVideo, lastAnalysis } = useSwingAi();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [videoUri, setVideoUri] = useState<string | undefined>(undefined);

  const analysis = useMemo(() => lastAnalysis, [lastAnalysis]);

  const runAnalysis = async (source: "camera" | "library") => {
    const permission =
      source === "camera"
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission needed", "Please allow access so Swing AI can analyze your swing.");
      return;
    }

    const result =
      source === "camera"
        ? await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Videos,
            quality: 0.8,
            videoMaxDuration: 15
          })
        : await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Videos,
            quality: 0.8
          });

    if (result.canceled || !result.assets.length) return;

    const pickedUri = result.assets[0].uri;
    setVideoUri(pickedUri);
    setIsAnalyzing(true);
    setTimeout(() => {
      analyzeSwingVideo(pickedUri);
      setIsAnalyzing(false);
    }, 1200);
  };

  return (
    <ScreenContainer
      title="Swing Upload"
      subtitle="Upload one swing and get a simple diagnosis + score."
    >
      <ChipSelector<ClubType>
        label="Club"
        options={CLUB_TYPES}
        value={selectedClub}
        onChange={setSelectedClub}
      />

      <SectionCard title="Video Analysis">
        <Text style={styles.helperText}>
          Current focus: {labelMiss(selectedMiss)} miss with {selectedClub}
        </Text>
        <View style={styles.row}>
          <ActionButton title="Record Swing" onPress={() => runAnalysis("camera")} />
          <ActionButton title="Upload Video" onPress={() => runAnalysis("library")} variant="secondary" />
        </View>
        {videoUri ? <Text style={styles.uriText}>Attached: {videoUri.split("/").slice(-1)[0]}</Text> : null}
      </SectionCard>

      {isAnalyzing ? (
        <SectionCard title="Analyzing">
          <View style={styles.loadingWrap}>
            <ActivityIndicator color={appTheme.colors.text} />
            <Text style={styles.helperText}>Checking path, face, posture, and tempo...</Text>
          </View>
        </SectionCard>
      ) : null}

      {analysis ? (
        <>
          <SectionCard title={`Swing Score: ${analysis.score.overall}/100`}>
            <ScoreBar label="Path" value={analysis.score.path} />
            <ScoreBar label="Face" value={analysis.score.face} />
            <ScoreBar label="Tempo" value={analysis.score.tempo} />
          </SectionCard>

          <SectionCard title="Likely Issues">
            {rankIssuesForDisplay(analysis.detectedIssues).map((issue) => (
              <Text key={issue} style={styles.bullet}>
                • {issue}
              </Text>
            ))}
          </SectionCard>

          <SectionCard title="Coach Summary">
            <Text style={styles.copy}>{analysis.summary}</Text>
            <Text style={styles.copy}>Refined diagnosis: {analysis.refinedDiagnosis}</Text>
          </SectionCard>
        </>
      ) : (
        <SectionCard title="No Video Yet">
          <Text style={styles.helperText}>
            Record or upload a video to generate your Swing Score and refine your miss diagnosis.
          </Text>
        </SectionCard>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: appTheme.spacing.sm
  },
  helperText: {
    ...appTheme.typography.body,
    color: appTheme.colors.textMuted
  },
  uriText: {
    ...appTheme.typography.caption,
    color: appTheme.colors.textMuted
  },
  loadingWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: appTheme.spacing.sm
  },
  bullet: {
    ...appTheme.typography.body,
    color: appTheme.colors.text,
    textTransform: "capitalize"
  },
  copy: {
    ...appTheme.typography.body,
    color: appTheme.colors.text
  }
});
