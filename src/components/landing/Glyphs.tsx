import React from "react";

export type GlyphName = "results" | "choices" | "seats" | "balance" | "checks" | "alternatives" | "approval";

/**
 * Large illustrations for the home page, drawn for school placement rather than taken from an icon library.
 * They are transparent: blue line work on whatever sits behind them, with one accent shape per drawing that
 * marks the thing being described. Styles live in landing.css under `.gl-*`.
 */

/** Results: students standing on ranked scores. The top scorer is the accent. */
const Results: React.FC = () => (
  <>
    <path className="gl-line" d="M12 104h96" />
    <rect className="gl-line" x="16" y="42" width="26" height="62" rx="5" />
    <rect className="gl-line" x="47" y="60" width="26" height="44" rx="5" />
    <rect className="gl-line" x="78" y="76" width="26" height="28" rx="5" />
    <circle className="gl-accent" cx="29" cy="24" r="10" />
    <circle className="gl-line" cx="60" cy="44" r="8" />
    <circle className="gl-line" cx="91" cy="60" r="7" />
    <path className="gl-faint" d="M29 58v22M60 76v14M91 90v6" />
  </>
);

/** Choices: one student, three ranked schools, tried in order. */
const Choices: React.FC = () => (
  <>
    <circle className="gl-line" cx="20" cy="60" r="11" />
    <circle className="gl-dot" cx="20" cy="60" r="3.5" />
    <path className="gl-line" d="M32 57C54 57 60 26 80 26" />
    <path className="gl-dash" d="M32 60h48" />
    <path className="gl-faint-dash" d="M32 63C54 63 60 94 80 94" />
    <rect className="gl-fill" x="82" y="14" width="26" height="26" rx="6" />
    <rect className="gl-line" x="82" y="47" width="26" height="26" rx="6" />
    <rect className="gl-line gl-quiet" x="82" y="81" width="26" height="26" rx="6" />
    <text className="gl-num gl-num--on" x="95" y="32" textAnchor="middle">1</text>
    <text className="gl-num" x="95" y="65" textAnchor="middle">2</text>
    <text className="gl-num gl-quiet-text" x="95" y="99" textAnchor="middle">3</text>
  </>
);

/** Seats: a school with a fixed set of seats, some taken, one held back. */
const Seats: React.FC = () => (
  <>
    <path className="gl-line" d="M10 40L60 14l50 26" />
    <rect className="gl-line" x="14" y="52" width="26" height="26" rx="6" />
    <rect className="gl-fill" x="47" y="52" width="26" height="26" rx="6" />
    <rect className="gl-line" x="80" y="52" width="26" height="26" rx="6" />
    <rect className="gl-line" x="14" y="86" width="26" height="26" rx="6" />
    <rect className="gl-line" x="47" y="86" width="26" height="26" rx="6" />
    <rect className="gl-dash-box" x="80" y="86" width="26" height="26" rx="6" />
  </>
);

/** Balance: the same rules for every student. A seat on one pan, a student on the other. */
const Balance: React.FC = () => (
  <>
    <path className="gl-line" d="M60 24v78M38 104h44" />
    <path className="gl-line" d="M22 36h76" />
    <circle className="gl-accent" cx="60" cy="30" r="7" />
    <path className="gl-faint" d="M22 36L10 72M22 36l12 36M98 36L86 72M98 36l12 36" />
    <path className="gl-line" d="M6 72q16 18 32 0M82 72q16 18 32 0" />
    <rect className="gl-line" x="16" y="54" width="12" height="12" rx="3" />
    <circle className="gl-line" cx="98" cy="60" r="6" />
  </>
);

/** Checks: every row is checked against the same list. */
const Checks: React.FC = () => (
  <>
    <rect className="gl-line" x="24" y="12" width="72" height="96" rx="9" />
    {[38, 62, 86].map((y, i) => (
      <g key={y}>
        <rect className="gl-line" x="38" y={y - 8} width="16" height="16" rx="4" />
        <path className={i === 0 ? "gl-accent-stroke" : "gl-tick"} d={`M42 ${y}l4 4 8-9`} />
        <path className="gl-faint" d={`M64 ${y}h20`} />
      </g>
    ))}
  </>
);

/** Alternatives: ranked options, with the best available marked. */
const Alternatives: React.FC = () => (
  <>
    <rect className="gl-line" x="14" y="62" width="26" height="46" rx="6" />
    <rect className="gl-fill" x="47" y="22" width="26" height="86" rx="6" />
    <rect className="gl-line" x="80" y="44" width="26" height="64" rx="6" />
    <path className="gl-dash" d="M27 54C27 42 34 36 44 36" />
    <path className="gl-faint" d="M10 112h100" />
  </>
);

/** Approval: a person reads a proposal and signs it off. */
const Approval: React.FC = () => (
  <>
    <circle className="gl-line" cx="32" cy="38" r="13" />
    <path className="gl-line" d="M8 104c0-26 11-38 24-38s24 12 24 38" />
    <rect className="gl-line" x="66" y="34" width="44" height="60" rx="7" />
    <path className="gl-faint" d="M76 56h24M76 68h24M76 80h14" />
    <circle className="gl-accent" cx="100" cy="30" r="15" />
    <path className="gl-on-accent" d="M93 30l5 5 9-10" />
  </>
);

const GLYPHS: Record<GlyphName, React.FC> = {
  results: Results,
  choices: Choices,
  seats: Seats,
  balance: Balance,
  checks: Checks,
  alternatives: Alternatives,
  approval: Approval,
};

export const Glyph: React.FC<{ name: GlyphName; className?: string }> = ({ name, className = "" }) => {
  const Art = GLYPHS[name];
  return (
    <svg className={`lp-glyph ${className}`.trim()} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
};
