import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { ChatMessage, ClubType, MissLogEntry, MissType, PracticePlan, SwingAnalysis } from "../data/types";
import {
  buildCoachingResponse,
  createChatResponse,
  createInitialMissLogs,
  generatePracticePlan,
  getIssueFromMiss,
  getRandomAnalysis,
  summarizeMissLogs
} from "../utils/coachEngine";

type SwingAiContextValue = {
  selectedMiss: MissType;
  selectedClub: ClubType;
  coaching: ReturnType<typeof buildCoachingResponse>;
  stillMissingCount: number;
  missLogs: MissLogEntry[];
  missSummary: ReturnType<typeof summarizeMissLogs>;
  lastAnalysis?: SwingAnalysis;
  chatHistory: ChatMessage[];
  setSelectedMiss: (miss: MissType) => void;
  setSelectedClub: (club: ClubType) => void;
  triggerStillMissing: () => void;
  addMissLog: (miss: MissType, club: ClubType) => void;
  analyzeSwingVideo: (videoUri?: string) => { analysis: SwingAnalysis; score: SwingAnalysis["score"] };
  sendChat: (input: string) => void;
  generatePlan: () => PracticePlan;
};

const SwingAiContext = createContext<SwingAiContextValue | undefined>(undefined);

export const SwingAiProvider = ({ children }: { children: React.ReactNode }): JSX.Element => {
  const [selectedMiss, setSelectedMiss] = useState<MissType>("slice");
  const [selectedClub, setSelectedClub] = useState<ClubType>("driver");
  const [stillMissingCount, setStillMissingCount] = useState<number>(0);
  const [missLogs, setMissLogs] = useState<MissLogEntry[]>(createInitialMissLogs());
  const [lastAnalysis, setLastAnalysis] = useState<SwingAnalysis | undefined>(undefined);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "I’m your Swing AI coach. Tell me your miss and I’ll give you a simple fix.",
      createdAt: Date.now()
    }
  ]);

  const coaching = useMemo(() => {
    return buildCoachingResponse(selectedMiss, selectedClub, stillMissingCount);
  }, [selectedMiss, selectedClub, stillMissingCount]);

  const updateSelectedMiss = useCallback((miss: MissType) => {
    setSelectedMiss(miss);
    setStillMissingCount(0);
  }, []);

  const updateSelectedClub = useCallback((club: ClubType) => {
    setSelectedClub(club);
  }, []);

  const triggerStillMissing = useCallback(() => {
    setStillMissingCount((prev) => prev + 1);
  }, []);

  const addMissLog = useCallback((miss: MissType, club: ClubType) => {
    setMissLogs((prev) => [
      ...prev,
      {
        id: `log-${Date.now()}-${Math.random().toString(16).slice(2)}`,
        miss,
        club,
        timestamp: Date.now()
      }
    ]);
  }, []);

  const analyzeSwingVideo = useCallback(
    (videoUri?: string) => {
      const generated = getRandomAnalysis(selectedMiss, selectedClub, videoUri);
      setLastAnalysis(generated.analysis);
      return generated;
    },
    [selectedMiss, selectedClub]
  );

  const missSummary = useMemo(() => summarizeMissLogs(missLogs), [missLogs]);

  const sendChat = useCallback(
    (input: string) => {
      const cleanInput = input.trim();
      if (!cleanInput) {
        return;
      }
      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        text: cleanInput,
        createdAt: Date.now()
      };
      const likelyMiss = getIssueFromMiss(cleanInput);
      const assistant = createChatResponse(cleanInput, selectedClub, likelyMiss ?? selectedMiss);
      setChatHistory((prev) => [...prev, userMessage, assistant]);
    },
    [selectedClub, selectedMiss]
  );

  const generatePlan = useCallback(() => {
    const focusMiss = missSummary.primaryMiss ?? selectedMiss;
    return generatePracticePlan(focusMiss, selectedClub, coaching.drills);
  }, [coaching.drills, missSummary.primaryMiss, selectedClub, selectedMiss]);

  const value = useMemo<SwingAiContextValue>(
    () => ({
      selectedMiss,
      selectedClub,
      coaching,
      stillMissingCount,
      missLogs,
      missSummary,
      lastAnalysis,
      chatHistory,
      setSelectedMiss: updateSelectedMiss,
      setSelectedClub: updateSelectedClub,
      triggerStillMissing,
      addMissLog,
      analyzeSwingVideo,
      sendChat,
      generatePlan
    }),
    [
      selectedMiss,
      selectedClub,
      coaching,
      stillMissingCount,
      missLogs,
      missSummary,
      lastAnalysis,
      chatHistory,
      updateSelectedMiss,
      updateSelectedClub,
      triggerStillMissing,
      addMissLog,
      analyzeSwingVideo,
      sendChat,
      generatePlan
    ]
  );

  return <SwingAiContext.Provider value={value}>{children}</SwingAiContext.Provider>;
};

export const useSwingAi = (): SwingAiContextValue => {
  const ctx = useContext(SwingAiContext);
  if (!ctx) {
    throw new Error("useSwingAi must be used inside SwingAiProvider");
  }
  return ctx;
};
