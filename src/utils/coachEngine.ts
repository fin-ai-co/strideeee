import {
  ChatMessage,
  ClubType,
  CoachingPlan,
  Drill,
  MissLogEntry,
  MissPatternSummary,
  MissType,
  PracticePlan,
  SwingAnalysis,
  SwingIssue,
  SwingScore
} from "../data/types";
import { CLUB_MODIFIERS, MISS_LIBRARY } from "../data/swingData";

const issuesByMiss: Record<MissType, SwingIssue[]> = {
  slice: ["path", "face", "tempo"],
  hook: ["face", "path", "tempo"],
  chunk: ["posture", "tempo", "path"],
  thin: ["posture", "tempo", "face"],
  push: ["path", "face", "tempo"],
  pull: ["path", "face", "tempo"]
};

const issuePriority: SwingIssue[] = ["path", "face", "posture", "tempo"];

function nowId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function pickDrills(main: Drill[], alt: Drill[], refinementLevel: number): Drill[] {
  if (refinementLevel <= 0) {
    return main.slice(0, 3);
  }
  if (refinementLevel === 1) {
    return [alt[0], main[1], alt[1]].filter(Boolean) as Drill[];
  }
  return alt.slice(0, 3);
}

export function buildCoachingResponse(
  miss: MissType,
  club: ClubType,
  refinementLevel: number
): CoachingPlan {
  const profile = MISS_LIBRARY[miss];
  const drills = pickDrills(profile.drills, profile.altDrills, refinementLevel);
  const diagnosis =
    refinementLevel === 0
      ? profile.diagnosis
      : "Your pattern improved, but a second move is still leaking into impact.";

  const cause = `${profile.rootCause} ${profile.clubCauses[club]} ${CLUB_MODIFIERS[club].causeAdjustment}`;
  const feelCue =
    refinementLevel === 0
      ? `${CLUB_MODIFIERS[club].feelAdjustment} ${profile.feelCue}`
      : `${CLUB_MODIFIERS[club].feelAdjustment} ${profile.refinedFeelCue}`;

  return {
    miss,
    club,
    diagnosis,
    cause,
    drills,
    feelCue,
    refinementLevel
  };
}

export function generateSwingScore(issues: SwingIssue[], club: ClubType): SwingScore {
  const penalty = issues.length * 6;
  const clubBump = club === "wedge" ? 3 : club === "driver" ? -2 : 0;
  const overall = Math.max(52, Math.min(96, 84 - penalty + clubBump));

  return {
    overall,
    path: Math.max(48, Math.min(95, 90 - (issues.includes("path") ? 11 : 3) + clubBump)),
    face: Math.max(48, Math.min(95, 90 - (issues.includes("face") ? 11 : 3) + clubBump)),
    tempo: Math.max(48, Math.min(95, 89 - (issues.includes("tempo") ? 10 : 4) + clubBump))
  };
}

export function getRandomAnalysis(miss: MissType, club: ClubType, videoUri?: string) {
  const detectedIssues = issuesByMiss[miss];
  const score = generateSwingScore(detectedIssues, club);
  const refined = buildCoachingResponse(miss, club, 1);
  const firstIssue = detectedIssues[0];

  const analysis: SwingAnalysis = {
    id: nowId("analysis"),
    miss,
    club,
    videoUri,
    detectedIssues,
    summary: `Video check shows your main leak is ${firstIssue}. Tempo is close, but impact control needs a small reset.`,
    refinedDiagnosis: refined.diagnosis,
    score
  };

  return { analysis, score };
}

export function createInitialMissLogs(): MissLogEntry[] {
  const now = Date.now();
  return [
    { id: nowId("log"), miss: "slice", club: "driver", timestamp: now - 1000 * 60 * 60 * 24 * 5 },
    { id: nowId("log"), miss: "slice", club: "driver", timestamp: now - 1000 * 60 * 60 * 24 * 4 },
    { id: nowId("log"), miss: "push", club: "driver", timestamp: now - 1000 * 60 * 60 * 24 * 3 },
    { id: nowId("log"), miss: "thin", club: "iron", timestamp: now - 1000 * 60 * 60 * 24 * 2 },
    { id: nowId("log"), miss: "slice", club: "iron", timestamp: now - 1000 * 60 * 60 * 24 }
  ];
}

export function summarizeMissLogs(entries: MissLogEntry[]): MissPatternSummary {
  if (entries.length === 0) {
    return {
      total: 0,
      breakdown: [],
      primaryMiss: null,
      insight: "No shots logged yet. Add misses to unlock trend insights."
    };
  }

  const counts: Record<MissType, number> = {
    slice: 0,
    hook: 0,
    chunk: 0,
    thin: 0,
    push: 0,
    pull: 0
  };

  entries.forEach((entry) => {
    counts[entry.miss] += 1;
  });

  const breakdown = (Object.keys(counts) as MissType[])
    .map((miss) => ({
      miss,
      count: counts[miss],
      percentage: Math.round((counts[miss] / entries.length) * 100)
    }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count);

  const primaryMiss = breakdown[0]?.miss ?? null;
  const insight = primaryMiss
    ? `You miss ${primaryMiss} ${breakdown[0].percentage}% of the time. Most likely issue: ${issuesByMiss[primaryMiss][0]}.`
    : "Keep logging to reveal your most common miss.";

  return {
    total: entries.length,
    breakdown,
    primaryMiss,
    insight
  };
}

export function getIssueFromMiss(text: string): MissType | null {
  const lower = text.toLowerCase();
  const misses: MissType[] = ["slice", "hook", "chunk", "thin", "push", "pull"];
  return misses.find((miss) => lower.includes(miss)) ?? null;
}

function inferClubFromText(text: string, fallback: ClubType): ClubType {
  const lower = text.toLowerCase();
  if (lower.includes("driver")) return "driver";
  if (lower.includes("wedge")) return "wedge";
  if (lower.includes("iron")) return "iron";
  return fallback;
}

export function createChatResponse(input: string, club: ClubType, miss: MissType): ChatMessage {
  const inferredClub = inferClubFromText(input, club);
  const plan = buildCoachingResponse(miss, inferredClub, 0);
  const drills = plan.drills.map((drill) => `${drill.title} (${drill.reps})`).join(" • ");

  return {
    id: nowId("chat"),
    role: "assistant",
    createdAt: Date.now(),
    text: `${plan.diagnosis}\nWhy: ${plan.cause}\nTry: ${drills}\nFeel: ${plan.feelCue}`
  };
}

export function generatePracticePlan(
  miss: MissType,
  club: ClubType,
  drills: Drill[]
): PracticePlan {
  return {
    id: nowId("plan"),
    title: "Weekly Swing Reset",
    objective: `Reduce ${miss} misses with your ${club}`,
    days: [
      {
        day: "Monday",
        objective: "Contact + start line",
        drills: [
          { name: drills[0].title, reps: drills[0].reps },
          { name: drills[1].title, reps: drills[1].reps }
        ]
      },
      {
        day: "Wednesday",
        objective: "Path and face control",
        drills: [
          { name: drills[1].title, reps: drills[1].reps },
          { name: drills[2].title, reps: drills[2].reps }
        ]
      },
      {
        day: "Saturday",
        objective: "Transfer to play",
        drills: [
          { name: "On-course simulation", reps: "9-hole session" },
          { name: "Log misses in app", reps: "After every hole" }
        ]
      }
    ]
  };
}

export function rankIssuesForDisplay(issues: SwingIssue[]): SwingIssue[] {
  return [...issues].sort((a, b) => issuePriority.indexOf(a) - issuePriority.indexOf(b));
}
