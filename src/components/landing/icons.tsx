import React from "react";

/**
 * The EduMatch icon family.
 *
 * One grid (24 x 24), one stroke (1.75, round caps), and one rule: every icon is drawn in the current
 * text colour plus a single solid accent shape, the "seat". That accent is the thread that ties the
 * set to the brand idea of a student finding a place. Icons are decorative by default (aria-hidden).
 */

interface IconProps {
  size?: number;
  className?: string;
}

const Base: React.FC<IconProps & { children: React.ReactNode }> = ({
  size = 24,
  className,
  children,
}) => (
  <svg
    className={`lp-ico ${className ?? ""}`.trim()}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

/** The solid accent shape shared by every icon. */
const seat = { className: "lp-ico-seat", fill: "currentColor", stroke: "none" } as const;

/** A student: head, shoulders, and the seat they are heading to. */
export const StudentIcon: React.FC<IconProps> = (p) => (
  <Base {...p}>
    <circle cx="10" cy="7.5" r="3.5" />
    <path d="M3.5 20c0-3.6 3-6 6.5-6s6.5 2.4 6.5 6" />
    <rect x="17" y="15" width="4.5" height="4.5" rx="1" {...seat} />
  </Base>
);

/** A school: gable, walls, and a solid door. */
export const SchoolIcon: React.FC<IconProps> = (p) => (
  <Base {...p}>
    <path d="M3 10.5 12 4l9 6.5" />
    <path d="M5 9.5V20h14V9.5" />
    <rect x="10" y="13.5" width="4" height="6.5" rx="0.8" {...seat} />
  </Base>
);

/** A match: a student node and a seat joined by a route. */
export const MatchIcon: React.FC<IconProps> = (p) => (
  <Base {...p}>
    <circle cx="5.5" cy="17.5" r="2.5" />
    <path d="M8 17.5h3a5 5 0 0 0 5-5v-3" />
    <rect x="13.5" y="3.5" width="5.5" height="5.5" rx="1.2" {...seat} />
  </Base>
);

/** Rules: ruled lines with a solid marker on the one being applied. */
export const RulesIcon: React.FC<IconProps> = (p) => (
  <Base {...p}>
    <path d="M10 6.5h10M10 12h10M10 17.5h6" />
    <rect x="3" y="4.5" width="4" height="4" rx="1" {...seat} />
    <path d="M3.5 11l1.5 1.5L7.5 10" />
    <path d="M3.5 16.5h4" />
  </Base>
);

/** AI support: a source node reaching three candidate places, one solid. */
export const InsightIcon: React.FC<IconProps> = (p) => (
  <Base {...p}>
    <circle cx="5" cy="12" r="2.5" />
    <path d="M7.5 12 16 5M7.5 12h8.5M7.5 12 16 19" />
    <circle cx="18" cy="4.5" r="1.8" />
    <rect x="15.5" y="9.7" width="5" height="4.6" rx="1" {...seat} />
    <circle cx="18" cy="19.5" r="1.8" />
  </Base>
);

/** Approval: a record with a solid tick, for a person signing off. */
export const ApproveIcon: React.FC<IconProps> = (p) => (
  <Base {...p}>
    <path d="M6 3h8l4 4v14H6z" />
    <path d="M14 3v4h4" />
    <circle cx="12" cy="15" r="3.2" {...seat} />
    <path d="m10.6 15 1 1 1.9-2" stroke="var(--lp-icon-on-seat, #fff)" />
  </Base>
);

/** Import: a grid of records arriving, one solid. */
export const ImportIcon: React.FC<IconProps> = (p) => (
  <Base {...p}>
    <path d="M4 11V5h16v6M4 11h16v8H4zM12 11v8M4 15h16" />
    <rect x="13.5" y="12.5" width="5" height="3" rx="0.6" {...seat} />
  </Base>
);

/** Reasons: a speech line that explains, with a solid lead. */
export const ReasonIcon: React.FC<IconProps> = (p) => (
  <Base {...p}>
    <path d="M4 5h16v11H11l-4.5 3.5V16H4z" />
    <rect x="7" y="8" width="3.5" height="3.5" rx="0.8" {...seat} />
    <path d="M13 9h4M13 12h2.5" />
  </Base>
);

/** Record: stacked history lines with a solid latest entry. */
export const RecordIcon: React.FC<IconProps> = (p) => (
  <Base {...p}>
    <path d="M4 7h4M4 12h4M4 17h4" />
    <path d="M11 7h9M11 12h9" />
    <rect x="11" y="14.5" width="9" height="5" rx="1.2" {...seat} />
  </Base>
);

/** Seats: a small hall of seats with one taken. */
export const SeatsIcon: React.FC<IconProps> = (p) => (
  <Base {...p}>
    <rect x="3.5" y="4" width="6" height="6" rx="1.2" />
    <rect x="14.5" y="4" width="6" height="6" rx="1.2" />
    <rect x="3.5" y="14" width="6" height="6" rx="1.2" />
    <rect x="14.5" y="14" width="6" height="6" rx="1.2" {...seat} />
  </Base>
);

export type IconName =
  | "student"
  | "school"
  | "match"
  | "rules"
  | "insight"
  | "approve"
  | "import"
  | "reason"
  | "record"
  | "seats";

const ICONS: Record<IconName, React.FC<IconProps>> = {
  student: StudentIcon,
  school: SchoolIcon,
  match: MatchIcon,
  rules: RulesIcon,
  insight: InsightIcon,
  approve: ApproveIcon,
  import: ImportIcon,
  reason: ReasonIcon,
  record: RecordIcon,
  seats: SeatsIcon,
};

export const Icon: React.FC<IconProps & { name: IconName }> = ({ name, ...props }) => {
  const Component = ICONS[name];
  return <Component {...props} />;
};
