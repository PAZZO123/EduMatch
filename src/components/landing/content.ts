import type { GlyphName } from "./Glyphs";
import type { IconName } from "./icons";

/**
 * All copy for the public site lives here. Every claim describes something the EduMatch demo build does
 * (see README and handover). House rule: no hyphens in visible copy, so write "AI assisted", "human
 * approved", "plain language". Technical ids and CSS are unaffected.
 */

export type LandingPageId = "home" | "how-it-works" | "our-approach" | "dev";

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
export const DECISION_PATH: IconItem[] = [
  {
    icon: "rules",
    title: "Choices and rules",
    text: "Each student's ranked choices, school capacity and entry requirements are applied the same way every time.",
  },
  {
    icon: "insight",
    title: "Alternatives when needed",
    text: "If no listed choice works and the student agreed to alternatives, the model ranks other schools that still have seats.",
  },
  {
    icon: "approve",
    title: "Officer approval",
    text: "Every proposal is a draft until an officer approves it, changes it with a reason, or rejects it.",
  },
];

/** The four things every placement weighs, shown as a typographic list. */
export const WEIGHED: { glyph: GlyphName; word: string; line: string }[] = [
  { glyph: "results", word: "Results", line: "Who qualifies, and who goes first." },
  { glyph: "choices", word: "Choices", line: "Up to three, tried in order." },
  { glyph: "seats", word: "Seats", line: "Fixed, and never given twice." },
  { glyph: "balance", word: "Rules", line: "The same for every student." },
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
    text: "The model only proposes alternative schools. Authorized officers review every draft and make the final decision.",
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

/**
 * The team page (/dev, deliberately not in the navigation). Names and roles are exactly as the team gave them.
 * Do not add biographies, achievements or photographs that the people themselves have not provided.
 */
export type TeamMarkName = "experience" | "data" | "backend" | "features" | "quality";

export interface TeamPerson {
  familyName: string;
  givenNames: string;
  role: string;
  mark: TeamMarkName;
}

export const TEAM: TeamPerson[] = [
  { familyName: "TUYISHIME", givenNames: "Eric", role: "Application User Experience & Documentation", mark: "experience" },
  { familyName: "TUYISINGIZE", givenNames: "Devotha", role: "Data & AI Lead", mark: "data" },
  { familyName: "MBABAZI", givenNames: "Patrick Straton", role: "Backend, AI Engineering & Hosting", mark: "backend" },
  { familyName: "UFITUMURAGE", givenNames: "Arcade", role: "Placement Features (Frontend)", mark: "features" },
  { familyName: "BAREKE IRADUKUNDA", givenNames: "Lionel", role: "QA, Security & Release", mark: "quality" },
];
