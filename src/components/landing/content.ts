import type { IconName } from "./icons";

/**
 * All copy for the public site lives here. Every claim describes something the EduMatch demo build does
 * (see README and handover). House rule: no hyphens in visible copy, so write "AI assisted", "human
 * approved", "plain language". Technical ids and CSS are unaffected.
 */

export type LandingPageId = "home" | "how-it-works" | "our-approach";

export const NAV_ITEMS: { id: LandingPageId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "how-it-works", label: "How it works" },
  { id: "our-approach", label: "Our approach" },
];

export interface IconItem {
  icon: IconName;
  title: string;
  text: string;
}

/** Who does what: the decision path on the home page. */
export const DECISION_PATH: (IconItem & { tag: string })[] = [
  {
    icon: "rules",
    tag: "Always",
    title: "Rules decide",
    text: "Each student's ranked choices, school capacity and entry requirements are applied the same way every time.",
  },
  {
    icon: "insight",
    tag: "Only when needed",
    title: "AI supports",
    text: "If no listed choice works and the student agreed to alternatives, AI ranks other schools that still have seats.",
  },
  {
    icon: "approve",
    tag: "Every time",
    title: "People approve",
    text: "Every proposal is a draft until an officer approves it, changes it with a reason, or rejects it.",
  },
];

/** The four things every placement weighs, shown as a typographic list. */
export const WEIGHED: { word: string; line: string }[] = [
  { word: "Results", line: "who qualifies, and who goes first" },
  { word: "Choices", line: "up to three, tried in order" },
  { word: "Seats", line: "fixed, and never given twice" },
  { word: "Rules", line: "the same for every student" },
];

/** Walkthrough data: the six student example from the SRS, with the expected results of the demo build. */
export interface Try {
  school: "A" | "B" | "C";
  result: "placed" | "full" | "below";
}
export interface WalkStep {
  id: string;
  score: number;
  choices: string;
  tries: Try[];
  placedAt: "A" | "B" | "C" | null;
  line: string;
}

export const WALK_SCHOOLS: { id: "A" | "B" | "C"; seats: number; needs: number }[] = [
  { id: "A", seats: 2, needs: 50 },
  { id: "B", seats: 1, needs: 50 },
  { id: "C", seats: 1, needs: 70 },
];

export const WALK_STEPS: WalkStep[] = [
  {
    id: "S1",
    score: 90,
    choices: "A, then B",
    tries: [{ school: "A", result: "placed" }],
    placedAt: "A",
    line: "Student 1 scored 90. School A has seats and the cutoff is 50, so the first choice is placed.",
  },
  {
    id: "S2",
    score: 85,
    choices: "A",
    tries: [{ school: "A", result: "placed" }],
    placedAt: "A",
    line: "Student 2 scored 85 and also gets a first choice. School A now has no seats left.",
  },
  {
    id: "S3",
    score: 80,
    choices: "A, then B",
    tries: [
      { school: "A", result: "full" },
      { school: "B", result: "placed" },
    ],
    placedAt: "B",
    line: "Student 3 scored 80. School A is full, so the second choice, School B, takes the seat.",
  },
  {
    id: "S4",
    score: 75,
    choices: "C",
    tries: [{ school: "C", result: "placed" }],
    placedAt: "C",
    line: "Student 4 scored 75. School C asks for 70, so the first choice is placed.",
  },
  {
    id: "S5",
    score: 65,
    choices: "A, then C",
    tries: [
      { school: "A", result: "full" },
      { school: "C", result: "below" },
    ],
    placedAt: null,
    line: "Student 5 scored 65. School A is full and School C asks for 70. No proposal yet, so an officer decides next.",
  },
  {
    id: "S6",
    score: 45,
    choices: "A",
    tries: [{ school: "A", result: "below" }],
    placedAt: null,
    line: "Student 6 scored 45, below the cutoff of 50. The reason is recorded and an officer decides next.",
  },
];

/** Capabilities, shown as an index beside a sample proposal. */
export const CAPABILITIES: IconItem[] = [
  {
    icon: "import",
    title: "Checked imports",
    text: "Upload student and school files. Every row is checked, and nothing is saved until the data is clean.",
  },
  {
    icon: "rules",
    title: "Rules first allocation",
    text: "Students are placed by priority, ranked choices, entry requirements and capacity.",
  },
  {
    icon: "insight",
    title: "AI ranked alternatives",
    text: "For students who allowed alternatives, AI ranks other eligible schools that still have seats.",
  },
  {
    icon: "reason",
    title: "Reasons in plain language",
    text: "Each proposal says why. Students left without a seat also get a suggested next step.",
  },
  {
    icon: "approve",
    title: "Human review",
    text: "Officers approve, change with a recorded reason, or reject. Nothing is final until approved.",
  },
  {
    icon: "record",
    title: "Audit and export",
    text: "Keep an audit log and placement history. Export approved placements and exceptions as CSV.",
  },
];

export interface Sample {
  key: string;
  tab: string;
  student: string;
  score: number;
  status: string;
  placedAt: string;
  how: string;
  reason: string;
  next: string;
}

/** Sample proposals taken from the six student fixtures. */
export const SAMPLES: Sample[] = [
  {
    key: "rules",
    tab: "Placed by rules",
    student: "Student 3",
    score: 80,
    status: "Draft proposal",
    placedAt: "School B",
    how: "Second choice",
    reason: "School A was full, so School B was tried next. The student meets its cutoff and a seat was free.",
    next: "An officer can approve, change or reject.",
  },
  {
    key: "ai",
    tab: "Suggested by AI",
    student: "Student 3",
    score: 80,
    status: "Draft proposal",
    placedAt: "School C",
    how: "AI suggestion, score 82 of 100",
    reason:
      "Both listed choices were full. The student allowed alternatives, so AI suggested the most compatible eligible school with a free seat.",
    next: "An officer can approve, change or reject.",
  },
  {
    key: "open",
    tab: "Needs a person",
    student: "Student 5",
    score: 65,
    status: "Not placed",
    placedAt: "No school yet",
    how: "Choices used up",
    reason: "School A was full and School C asks for 70. The student did not allow alternatives.",
    next: "Contact the family, or assign a school that still has seats. The officer records the reason.",
  },
];

export interface JourneyStep {
  icon: IconName;
  title: string;
  short: string;
  long: string;
}

export const JOURNEY: JourneyStep[] = [
  {
    icon: "import",
    title: "Prepare the cohort",
    short: "Upload records, results and school choices, then check the data.",
    long: "Upload O’Level candidate records, academic results and school preferences. Check the data before any proposal is made.",
  },
  {
    icon: "rules",
    title: "Set the rules",
    short: "Bring capacity, entry requirements and allocation rules together.",
    long: "Bring together school capacity, entry requirements and the rules that guide allocation.",
  },
  {
    icon: "match",
    title: "Generate proposals",
    short: "Run placement, with AI help where choices cannot be met.",
    long: "Run the placement. AI helps find suitable alternatives where listed choices cannot be met.",
  },
  {
    icon: "approve",
    title: "Review and approve",
    short: "Officers read the reasons and approve the final decisions.",
    long: "Read each proposal and its reasons. Authorized officers approve final decisions and export the results.",
  },
];

export const STAKEHOLDERS: { who: string; text: string }[] = [
  {
    who: "For placement officers",
    text: "Review each proposal with its reasons in front of you. Approve, change with a reason, or reject.",
  },
  {
    who: "For school administrators",
    text: "See capacity, reserved seats and approved seats, and how many students ranked each school.",
  },
  {
    who: "For students",
    text: "Listed choices come first, and every outcome has a reason a person can read and check.",
  },
];

/** Real validation results from the model comparison (README). Lower is better. */
export const MODEL_ERRORS: { name: string; wrong: number }[] = [
  { name: "Linear Regression", wrong: 0 },
  { name: "Extra Trees", wrong: 1.16 },
  { name: "Random Forest", wrong: 1.83 },
  { name: "k Nearest Neighbours", wrong: 5.62 },
  { name: "Neural Network", wrong: 6.35 },
  { name: "Gradient Boosting", wrong: 7.85 },
  { name: "Decision Tree", wrong: 8.21 },
];

export const PRINCIPLES: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "approve",
    title: "People stay in charge",
    text: "AI supports the decision. Authorized officers review every proposal and remain responsible for the final approval.",
  },
  {
    icon: "rules",
    title: "Constraints stay fixed",
    text: "Eligibility, student preferences and school capacity give the workflow a clear structure.",
  },
  {
    icon: "record",
    title: "Decisions can be traced",
    text: "Reasons and placement history give your team the context to review a recommendation.",
  },
];

export const RULES_DO: string[] = [
  "Try each student's ranked choices in order",
  "Check entry requirements",
  "Enforce school capacity and one seat per student",
  "Check every plan again before it is saved",
];

export const AI_DOES: string[] = [
  "Ranks other eligible schools for students who allowed alternatives",
  "Shows how each score was made up",
  "Never overrides entry requirements or capacity",
  "Is recorded with every run, with model and version",
];

export const OPENNESS: { title: string; text: string }[] = [
  {
    title: "Synthetic data, demo policy",
    text: "This demonstration uses synthetic data and an illustrative placement policy. It does not show real placement results.",
  },
  {
    title: "Scores show compatibility",
    text: "AI scores rank options against a disclosed formula. They do not predict admission success.",
  },
  {
    title: "People stay accountable",
    text: "Proposals stay drafts until an authorized officer approves them, and every decision goes in the audit log.",
  },
];
