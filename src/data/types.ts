export type MissType = "slice" | "hook" | "chunk" | "thin" | "push" | "pull";

export type ClubType = "driver" | "iron" | "wedge";

export type SwingIssue = "path" | "face" | "posture" | "tempo";

export interface Drill {
  id: string;
  title: string;
  howTo: string;
  reps: string;
}

export interface MissProfile {
  miss: MissType;
  label: string;
  diagnosis: string;
  rootCause: string;
  clubCauses: Record<ClubType, string>;
  drills: Drill[];
  altDrills: Drill[];
  feelCue: string;
  refinedFeelCue: string;
}

export interface CoachingPlan {
  miss: MissType;
  club: ClubType;
  diagnosis: string;
  cause: string;
  drills: Drill[];
  feelCue: string;
  refinementLevel: number;
}

export interface SwingScore {
  overall: number;
  path: number;
  face: number;
  tempo: number;
}

export interface SwingAnalysis {
  id: string;
  miss: MissType;
  club: ClubType;
  videoUri?: string;
  detectedIssues: SwingIssue[];
  summary: string;
  refinedDiagnosis: string;
  score: SwingScore;
}

export interface MissLogEntry {
  id: string;
  miss: MissType;
  club: ClubType;
  timestamp: number;
}

export interface MissBreakdown {
  miss: MissType;
  count: number;
  percentage: number;
}

export interface MissPatternSummary {
  total: number;
  breakdown: MissBreakdown[];
  primaryMiss: MissType | null;
  insight: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt: number;
}

export interface PracticeDayPlan {
  day: string;
  objective: string;
  drills: Array<{
    name: string;
    reps: string;
  }>;
}

export interface PracticePlan {
  id: string;
  title: string;
  objective: string;
  days: PracticeDayPlan[];
}
