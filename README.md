# Swing AI (React Native + Expo)

Swing AI is a modern, AI-powered golf coaching app focused on one outcome:  
**helping golfers fix bad shots quickly with clear, actionable guidance.**

This is a mobile-first React Native app with a premium dark UI, simple coaching flows, and dynamic drill recommendations.

## Tech Stack

- React Native (Expo)
- TypeScript
- React Navigation (bottom tabs)
- Expo Image Picker (video upload / record)

## Run Locally

```bash
npm install
npm start
```

Type check:

```bash
npm run typecheck
```

## Product Features Implemented

### 1) Fix My Miss (Primary)
- Select miss: slice, hook, chunk, thin, push, pull
- Select club context: driver, iron, wedge
- AI coaching output includes:
  - Diagnosis
  - Root cause (why)
  - 2-3 targeted drills
  - 1 feel cue
- Includes **Still having this issue?** refinement loop that updates diagnosis and drills

### 2) Swing Upload (Video Analysis)
- Record or upload swing video
- High-level analysis outputs:
  - likely issues (path / face / posture / tempo)
  - refined diagnosis
  - simple coach summary
- Generates **Swing Score**:
  - Overall /100
  - Path
  - Face
  - Tempo

### 3) AI Coach Chat
- Conversational coaching UI
- Handles prompts like:
  - "Why do I slice my driver?"
  - "Why do I top my irons?"
  - "How do I fix my swing?"
- Returns concise, actionable coaching with drills and feel cues

### 4) Still Missing? Feedback Loop
- Present in Fix My Miss flow
- Rebuilds diagnosis and rotates alternate drills to mimic real coach adaptation

### 5) Smart Drill System
- No generic drill library screen
- Drills are dynamically selected from issue + club context + refinement state

### 6) Miss Pattern Tracker
- Log misses over time
- View miss percentages and trend summary
- Connects dominant miss pattern to likely underlying swing issue

### 7) Swing Score
- Displayed after swing video analysis
- Clean bars for path/face/tempo + overall score

### 8) Club-Specific Advice
- Cause + feel guidance adjusted by:
  - Driver
  - Iron
  - Wedge

### 9) Practice Plan Generator
- Generates simple weekly plan based on:
  - selected miss
  - logged patterns
  - selected club
- Includes structure, drills, reps

## App Structure

```text
App.tsx
src/
  components/
    ActionButton.tsx
    ChipSelector.tsx
    ScreenContainer.tsx
    ScoreBar.tsx
    SectionCard.tsx
  context/
    SwingAiContext.tsx
  data/
    swingData.ts
    types.ts
  navigation/
    RootTabs.tsx
  screens/
    CoachChatScreen.tsx
    FixMyMissScreen.tsx
    MissTrackerScreen.tsx
    PracticePlanScreen.tsx
    SwingUploadScreen.tsx
  utils/
    coachEngine.ts
    theme.ts
```

## Design Notes

- Minimalist premium black/white interface
- Clean typography and uppercase accents
- Mobile-first spacing and card system
- Smooth UX with lightweight feedback states

