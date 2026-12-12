import React from "react";

export type StageKind = "cohort" | "rules" | "proposals" | "approve";

/**
 * One illustration per stage of the placement process, drawn in the same language as the icon family:
 * navy line work, round caps, and a single accent shape that marks the thing that matters in that stage.
 * Styles live in landing.css under `.sa-*`.
 */
const Cohort: React.FC = () => (
  <>
    <rect className="sa-sheet" x="36" y="16" width="288" height="208" rx="12" />
    <rect className="sa-ink" x="56" y="36" width="96" height="8" rx="4" />
    {[0, 1, 2, 3, 4].map((i) => {
      const y = 76 + i * 30;
      const flagged = i === 3;
      return (
        <g key={i}>
          <circle className="sa-line" cx="70" cy={y} r="9" />
          <rect className="sa-soft" x="92" y={y - 3} width={84 - (i % 3) * 10} height="6" rx="3" />
          <rect className="sa-soft" x="200" y={y - 3} width="44" height="6" rx="3" />
          {flagged ? (
            <>
              <rect className="sa-seat" x="268" y={y - 11} width="22" height="22" rx="5" />
              <path className="sa-on-seat" d={`M279 ${y - 5}v6M279 ${y + 5}h.01`} />
            </>
          ) : (
            <path className="sa-tick" d={`M269 ${y}l6 6 12-13`} />
          )}
        </g>
      );
    })}
  </>
);

const Rules: React.FC = () => {
  const schools = [
    { x: 92, seats: 2, cut: 0.5, name: "A" },
    { x: 180, seats: 1, cut: 0.5, name: "B" },
    { x: 268, seats: 1, cut: 0.7, name: "C" },
  ];
  return (
    <>
      {schools.map((s) => (
        <g key={s.name}>
          <rect className="sa-soft" x={s.x - 36} y="64" width="72" height="6" rx="3" />
          <circle className="sa-accent" cx={s.x - 36 + 72 * s.cut} cy="67" r="8" />
          {Array.from({ length: s.seats }).map((_, i) => (
            <rect key={i} className="sa-solid" x={s.x - 17} y={176 - i * 46} width="34" height="34" rx="7" />
          ))}
          <text className="sa-text" x={s.x} y="228" textAnchor="middle">
            {s.name}
          </text>
        </g>
      ))}
    </>
  );
};

const Proposals: React.FC = () => {
  const students = [44, 92, 140, 188];
  const seats = [56, 120, 184];
  return (
    <>
      <path className="sa-route" d="M70 44C160 44 170 74 262 74" />
      <path className="sa-route" d="M70 92C160 92 170 80 262 80" />
      <path className="sa-route" d="M70 140C160 140 170 138 262 138" />
      <path className="sa-route sa-route--ai" d="M70 188C150 188 170 200 262 202" />
      <circle className="sa-accent" cx="166" cy="196" r="8" />
      {students.map((y) => (
        <circle key={y} className="sa-student" cx="58" cy={y} r="12" />
      ))}
      {seats.map((y, i) => (
        <rect key={y} className={i === 2 ? "sa-seat" : "sa-solid"} x="262" y={y} width="40" height="40" rx="8" />
      ))}
    </>
  );
};

const Approve: React.FC = () => (
  <>
    <rect className="sa-sheet" x="44" y="24" width="196" height="184" rx="12" />
    <rect className="sa-ink" x="64" y="46" width="84" height="8" rx="4" />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect className="sa-soft" x="64" y={80 + i * 28} width="48" height="6" rx="3" />
        <rect className="sa-soft" x="128" y={80 + i * 28} width={86 - i * 14} height="6" rx="3" />
      </g>
    ))}
    <path className="sa-dash" d="M64 176h150" />
    <circle className="sa-seat" cx="236" cy="52" r="26" />
    <path className="sa-on-seat" d="M224 52l8 8 15-16" />
    <path className="sa-route" d="M240 150h30" />
    <path className="sa-line" d="M264 142l8 8-8 8" />
    <rect className="sa-sheet" x="284" y="124" width="44" height="58" rx="8" />
    <path className="sa-line" d="M306 140v22m-8-8l8 8 8-8" />
  </>
);

const ART: Record<StageKind, React.FC> = { cohort: Cohort, rules: Rules, proposals: Proposals, approve: Approve };

export const StageArt: React.FC<{ kind: StageKind }> = ({ kind }) => {
  const Art = ART[kind];
  return (
    <svg className={`lp-stage-svg sa-${kind}`} viewBox="0 0 360 240" aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
};
