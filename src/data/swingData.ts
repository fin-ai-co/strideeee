import { ClubType, MissProfile, MissType } from "./types";

export const MISS_TYPES: MissType[] = ["slice", "hook", "chunk", "thin", "push", "pull"];
export const CLUB_TYPES: ClubType[] = ["driver", "iron", "wedge"];

export const CLUB_MODIFIERS: Record<
  ClubType,
  {
    causeAdjustment: string;
    feelAdjustment: string;
  }
> = {
  driver: {
    causeAdjustment:
      "With driver, speed and shaft length magnify face and path errors, so misses curve more.",
    feelAdjustment: "Driver focus: smooth tempo first, then full speed."
  },
  iron: {
    causeAdjustment:
      "With irons, strike location and low point control matter most for straight, crisp contact.",
    feelAdjustment: "Iron focus: ball first, then turf."
  },
  wedge: {
    causeAdjustment:
      "With wedges, deceleration and trying to scoop are common reasons contact gets inconsistent.",
    feelAdjustment: "Wedge focus: short, committed swing with chest rotating through."
  }
};

export const MISS_LIBRARY: Record<MissType, MissProfile> = {
  slice: {
    miss: "slice",
    label: "Slice",
    diagnosis: "Ball starts near target and curves right.",
    rootCause: "Face is open to path at impact, often from an outside-in downswing.",
    clubCauses: {
      driver: "Longer club makes face control harder, so open face creates bigger right curve.",
      iron: "Steep transition can leave face open and path left.",
      wedge: "Deceleration often keeps face open through strike."
    },
    drills: [
      {
        id: "slc1",
        title: "Headcover Gate",
        howTo: "Place a headcover just outside the ball. Miss it on the downswing.",
        reps: "3 sets x 8 swings"
      },
      {
        id: "slc2",
        title: "Lead Hand Release",
        howTo: "Half swings feeling lead hand rotate so logo faces ground after impact.",
        reps: "20 reps"
      },
      {
        id: "slc3",
        title: "Start-Line Gate",
        howTo: "Hit through a tee gate 2 feet ahead to train face control.",
        reps: "15 balls"
      }
    ],
    altDrills: [
      {
        id: "slc4",
        title: "Split-Hand Pump",
        howTo: "Separate hands and pump halfway down to feel shallower path.",
        reps: "3 sets x 6 reps"
      },
      {
        id: "slc5",
        title: "Toe-Up to Toe-Up",
        howTo: "Make waist-high swings with square face checkpoints.",
        reps: "30 reps"
      },
      {
        id: "slc6",
        title: "Step-Through",
        howTo: "Step toward target during downswing to keep motion athletic.",
        reps: "2 sets x 10 swings"
      }
    ],
    feelCue: "Feel the clubface turning over with your body, not your hands flipping.",
    refinedFeelCue: "Feel your trail palm covering the ball through impact."
  },
  hook: {
    miss: "hook",
    label: "Hook",
    diagnosis: "Ball starts near target and turns hard left.",
    rootCause: "Face is too closed to path at impact.",
    clubCauses: {
      driver: "High speed plus active hands can shut the face quickly.",
      iron: "Ball too far back can close face early.",
      wedge: "Over-rotation of forearms can produce low left rockets."
    },
    drills: [
      {
        id: "hok1",
        title: "Hold-Off Finish",
        howTo: "Hit 3/4 swings and keep glove logo facing target longer.",
        reps: "15 balls"
      },
      {
        id: "hok2",
        title: "Neutral Grip Check",
        howTo: "Set lead hand so 2 knuckles are visible.",
        reps: "10 setup reps + 10 shots"
      },
      {
        id: "hok3",
        title: "Chest Through",
        howTo: "Rotate chest to finish before hands roll over.",
        reps: "3 sets x 8 swings"
      }
    ],
    altDrills: [
      {
        id: "hok4",
        title: "Alignment Stick Exit",
        howTo: "Place stick just outside ball and swing left exit to neutralize in-out.",
        reps: "12 balls"
      },
      {
        id: "hok5",
        title: "Trail Hand Off",
        howTo: "Lead-hand-only chip swings for face awareness.",
        reps: "20 reps"
      },
      {
        id: "hok6",
        title: "Pause and Turn",
        howTo: "Pause at top then turn through with torso.",
        reps: "2 sets x 10"
      }
    ],
    feelCue: "Feel your chest keeps turning while hands stay quieter.",
    refinedFeelCue: "Feel the face staying square to target for a split-second longer."
  },
  chunk: {
    miss: "chunk",
    label: "Chunk",
    diagnosis: "Club hits ground before the ball.",
    rootCause: "Low point is behind the ball, often from hanging back.",
    clubCauses: {
      driver: "Losing posture can make the bottom of swing happen too early.",
      iron: "Weight stays trail-side, so club bottoms out early.",
      wedge: "Trying to lift the ball creates early release and fat contact."
    },
    drills: [
      {
        id: "chk1",
        title: "Line Drill",
        howTo: "Draw a line; strike turf in front of line every swing.",
        reps: "25 reps"
      },
      {
        id: "chk2",
        title: "Lead-Side Step",
        howTo: "Step toward target in transition to move pressure forward.",
        reps: "3 sets x 8"
      },
      {
        id: "chk3",
        title: "Towel Behind Ball",
        howTo: "Place towel 4 inches behind ball. Miss towel and hit ball first.",
        reps: "15 balls"
      }
    ],
    altDrills: [
      {
        id: "chk4",
        title: "Impact Bag Brush",
        howTo: "Hit bag with hands ahead and chest over lead leg.",
        reps: "20 reps"
      },
      {
        id: "chk5",
        title: "9-to-3 Strike",
        howTo: "Controlled half swings focusing on ball-then-turf.",
        reps: "18 balls"
      },
      {
        id: "chk6",
        title: "Narrow Stance Punch",
        howTo: "Narrow stance punches to train centered turn and low point.",
        reps: "2 sets x 12"
      }
    ],
    feelCue: "Feel chest and belt buckle moving toward target before impact.",
    refinedFeelCue: "Feel pressure in your lead heel at the start of downswing."
  },
  thin: {
    miss: "thin",
    label: "Thin",
    diagnosis: "You catch the ball too high on the face or blade it.",
    rootCause: "Body rises through impact and low point gets too high.",
    clubCauses: {
      driver: "Reaching for ball can raise handle and strike high/thin.",
      iron: "Early extension lifts chest and exposes leading edge.",
      wedge: "Fast hands can pull torso up through strike."
    },
    drills: [
      {
        id: "thn1",
        title: "Posture Wall",
        howTo: "Practice swings with glutes lightly touching wall.",
        reps: "20 reps"
      },
      {
        id: "thn2",
        title: "Brush Grass",
        howTo: "No-ball swings brushing same patch of turf.",
        reps: "30 reps"
      },
      {
        id: "thn3",
        title: "Contact Ladder",
        howTo: "5 quarter, 5 half, 5 full swings with stable height.",
        reps: "15 balls"
      }
    ],
    altDrills: [
      {
        id: "thn4",
        title: "Chair Depth Drill",
        howTo: "Keep hips back against chair line in downswing.",
        reps: "3 sets x 8"
      },
      {
        id: "thn5",
        title: "Feet-Flare Rotation",
        howTo: "Flare both feet to improve turn without standing up.",
        reps: "20 reps"
      },
      {
        id: "thn6",
        title: "Low Tee Strike",
        howTo: "Hit low-tee shots to keep swing height controlled.",
        reps: "12 balls"
      }
    ],
    feelCue: "Feel your chest staying over the ball one beat longer.",
    refinedFeelCue: "Feel your sternum staying quiet while arms swing through."
  },
  push: {
    miss: "push",
    label: "Push",
    diagnosis: "Ball starts right and stays right.",
    rootCause: "Path and face are both pointed right at impact.",
    clubCauses: {
      driver: "Blocked release and slide without turn leave face/path right.",
      iron: "Ball too far forward can leave strike open to target.",
      wedge: "Steering motion prevents natural release."
    },
    drills: [
      {
        id: "psh1",
        title: "Pump and Turn",
        howTo: "Pump halfway down then rotate through to target.",
        reps: "3 sets x 8"
      },
      {
        id: "psh2",
        title: "Gate Start-Line",
        howTo: "Set tee gate and start shots through center.",
        reps: "16 balls"
      },
      {
        id: "psh3",
        title: "Release Awareness",
        howTo: "Half swings with smooth release through impact.",
        reps: "20 reps"
      }
    ],
    altDrills: [
      {
        id: "psh4",
        title: "Trail-Foot Back",
        howTo: "Drop trail foot back to encourage body turn.",
        reps: "2 sets x 10"
      },
      {
        id: "psh5",
        title: "Forearm Matchups",
        howTo: "Rehearse square forearms at waist-high checkpoints.",
        reps: "24 reps"
      },
      {
        id: "psh6",
        title: "9 Ball Window",
        howTo: "Hit 9 shots trying 3 small start windows.",
        reps: "9 balls"
      }
    ],
    feelCue: "Feel the clubhead pass your hands naturally through impact.",
    refinedFeelCue: "Feel your body turning left as the face squares."
  },
  pull: {
    miss: "pull",
    label: "Pull",
    diagnosis: "Ball starts left and flies mostly straight left.",
    rootCause: "Path and face are left at impact, often over-the-top.",
    clubCauses: {
      driver: "Shoulders firing early can throw path left fast.",
      iron: "Upper body starts down first and cuts across ball.",
      wedge: "Aggressive arms from top drag path left."
    },
    drills: [
      {
        id: "pll1",
        title: "Top Pause",
        howTo: "Pause at top, then start down from lower body.",
        reps: "3 sets x 7"
      },
      {
        id: "pll2",
        title: "Inside Tee",
        howTo: "Place tee outside ball; miss it to shallow path.",
        reps: "15 balls"
      },
      {
        id: "pll3",
        title: "Sequence Slow-Mo",
        howTo: "Slow swings: hips, torso, then arms.",
        reps: "18 reps"
      }
    ],
    altDrills: [
      {
        id: "pll4",
        title: "Trail Elbow Slot",
        howTo: "Rehearse trail elbow dropping in front of hip.",
        reps: "20 reps"
      },
      {
        id: "pll5",
        title: "Split-Stance Shallow",
        howTo: "Split stance swings to feel inside delivery.",
        reps: "2 sets x 10"
      },
      {
        id: "pll6",
        title: "Three-Quarter Tempo",
        howTo: "3/4 speed shots to own sequencing.",
        reps: "15 balls"
      }
    ],
    feelCue: "Feel your hands drop first, then chest unwinds.",
    refinedFeelCue: "Feel your back staying to target a fraction longer in transition."
  }
};

export function labelMiss(miss: MissType): string {
  return MISS_LIBRARY[miss].label;
}
