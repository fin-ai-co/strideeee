import React, { useMemo, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSwingAi } from "../context/SwingAiContext";
import { ScreenContainer } from "../components/ScreenContainer";
import { SectionCard } from "../components/SectionCard";
import { ActionButton } from "../components/ActionButton";
import { appTheme } from "../utils/theme";
import { CLUB_TYPES } from "../data/swingData";
import { ClubType } from "../data/types";
import { ChipSelector } from "../components/ChipSelector";

function labelClub(club: ClubType): string {
  return club.toUpperCase();
}

export function CoachChatScreen(): JSX.Element {
  const { chatHistory, sendChat, selectedClub, setSelectedClub } = useSwingAi();
  const [input, setInput] = useState("");

  const quickPrompts = useMemo(
    () => [
      "Why do I slice my driver?",
      "Why do I top my irons?",
      "How do I fix my swing quickly?"
    ],
    []
  );

  const submit = () => {
    const value = input.trim();
    if (!value) return;
    sendChat(value);
    setInput("");
  };

  return (
    <ScreenContainer scrollable={false}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
        style={styles.flex}
      >
        <View style={styles.headerWrap}>
          <Text style={styles.title}>AI Coach Chat</Text>
          <Text style={styles.subtitle}>Ask anything. Get clear fixes, drills, and feel cues.</Text>
        </View>

        <SectionCard>
          <ChipSelector
            label="Club Context"
            options={CLUB_TYPES}
            value={selectedClub}
            onChange={setSelectedClub}
            formatLabel={labelClub}
          />
        </SectionCard>

        <ScrollView contentContainerStyle={styles.messagesContainer} showsVerticalScrollIndicator={false}>
          {chatHistory.map((message) => {
            const user = message.role === "user";
            return (
              <View key={message.id} style={[styles.bubble, user ? styles.userBubble : styles.assistantBubble]}>
                <Text style={[styles.bubbleRole, user ? styles.userRole : styles.assistantRole]}>
                  {user ? "YOU" : "COACH"}
                </Text>
                <Text style={styles.bubbleText}>{message.text}</Text>
              </View>
            );
          })}
        </ScrollView>

        <SectionCard>
          <Text style={styles.quickLabel}>Try a quick question</Text>
          <View style={styles.quickWrap}>
            {quickPrompts.map((prompt) => (
              <ActionButton
                key={prompt}
                label={prompt}
                onPress={() => sendChat(prompt)}
                variant="secondary"
                compact
              />
            ))}
          </View>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type your swing question..."
            placeholderTextColor={appTheme.colors.textMuted}
            style={styles.input}
            multiline
          />
          <ActionButton label="Send to Coach" onPress={submit} fullWidth />
        </SectionCard>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, gap: appTheme.spacing.md, paddingBottom: appTheme.spacing.md },
  headerWrap: { gap: 6 },
  title: { ...appTheme.typography.title, color: appTheme.colors.text, textTransform: "uppercase" },
  subtitle: { ...appTheme.typography.body, color: appTheme.colors.textMuted },
  messagesContainer: { gap: appTheme.spacing.sm, paddingBottom: appTheme.spacing.sm },
  bubble: { borderRadius: appTheme.radius.md, borderWidth: 1, padding: appTheme.spacing.md, gap: 8 },
  userBubble: {
    alignSelf: "flex-end",
    backgroundColor: appTheme.colors.text,
    borderColor: appTheme.colors.text,
    width: "88%"
  },
  assistantBubble: {
    alignSelf: "flex-start",
    backgroundColor: appTheme.colors.surface,
    borderColor: appTheme.colors.border,
    width: "95%"
  },
  bubbleRole: { ...appTheme.typography.caption, fontWeight: "700" },
  userRole: { color: appTheme.colors.background },
  assistantRole: { color: appTheme.colors.textMuted },
  bubbleText: { ...appTheme.typography.body, color: appTheme.colors.text, lineHeight: 22 },
  quickLabel: { ...appTheme.typography.caption, color: appTheme.colors.textMuted, textTransform: "uppercase" },
  quickWrap: { gap: appTheme.spacing.sm },
  input: {
    minHeight: 80,
    borderRadius: appTheme.radius.md,
    borderWidth: 1,
    borderColor: appTheme.colors.border,
    backgroundColor: appTheme.colors.background,
    color: appTheme.colors.text,
    paddingHorizontal: appTheme.spacing.md,
    paddingVertical: appTheme.spacing.sm
  }
});
