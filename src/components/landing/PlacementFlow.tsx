import React from "react";
import { Icon } from "./icons";
import { Reveal } from "./Reveal";
import { useReducedMotion } from "./hooks";

const INPUTS = ["Results", "Ranked choices", "School seats", "Entry rules"];
const OUTPUTS = [
  { name: "School A", note: "Draft proposal" },
  { name: "School B", note: "Draft proposal" },
  { name: "Not placed", note: "Reason recorded" },
];

// Connector geometry (px). Rows are fixed so the curves meet the boxes exactly.
const GAP_W = 80;
const H = 360;
const inputY = [40.5, 133.5, 226.5, 319.5]; // centres of 4 rows of 81px, gap 12
const outputY = [56, 180, 304]; // centres of 3 rows of 112px, gap 12
const mid = H / 2;

const curve = (y1: number, y2: number) =>
  `M0 ${y1} C ${GAP_W * 0.55} ${y1}, ${GAP_W * 0.45} ${y2}, ${GAP_W} ${y2}`;

const Connector: React.FC<{ ys: number[]; toHub: boolean; still: boolean }> = ({ ys, toHub, still }) => (
  <svg
    className="lp-flow-lines"
    width={GAP_W}
    height={H}
    viewBox={`0 0 ${GAP_W} ${H}`}
    aria-hidden="true"
    focusable="false"
  >
    {ys.map((y, i) => {
      const d = toHub ? curve(y, mid) : curve(mid, y);
      const id = `${toHub ? "in" : "out"}${i}`;
      return (
        <g key={id}>
          <path id={id} d={d} className="lp-flow-line" />
          {!still && (
            <rect width="7" height="7" x="-3.5" y="-3.5" rx="1.5" className="lp-flow-bit">
              <animateMotion dur="3.2s" begin={`${i * 0.7}s`} repeatCount="indefinite" rotate="0">
                <mpath href={`#${id}`} />
              </animateMotion>
            </rect>
          )}
        </g>
      );
    })}
  </svg>
);

/**
 * One figure, one claim: facts go in, rules and AI make draft proposals, a person reviews them.
 * On narrow screens the connectors are dropped and the three groups stack.
 */
export const PlacementFlow: React.FC = () => {
  const still = useReducedMotion();
  return (
    <Reveal
      as="figure"
      className="lp-flow"
      aria-label="Results, choices, seats and entry rules go into the placement engine, which makes draft proposals for an officer to review"
    >
      <div className="lp-flow-grid">
        <div className="lp-flow-col lp-flow-in">
          <span className="lp-flow-label">What goes in</span>
          <ul>
            {INPUTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <Connector ys={inputY} toHub still={still} />

        <div className="lp-flow-hub">
          <span className="lp-flow-label">Placement engine</span>
          <div className="lp-hub-layer">
            <Icon name="rules" size={26} />
            <div>
              <strong>Rules decide</strong>
              <span>Choices, cutoffs and seats</span>
            </div>
          </div>
          <div className="lp-hub-layer is-ai">
            <Icon name="insight" size={26} />
            <div>
              <strong>AI supports</strong>
              <span>Only when choices cannot be met</span>
            </div>
          </div>
          <div className="lp-hub-check">Every plan is checked again before it is saved</div>
        </div>

        <Connector ys={outputY} toHub={false} still={still} />

        <div className="lp-flow-col lp-flow-out">
          <span className="lp-flow-label">What comes out</span>
          <ul>
            {OUTPUTS.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <figcaption className="lp-flow-review">
        <Icon name="approve" size={30} />
        <div>
          <strong>An officer reviews every proposal</strong>
          <span>Approve, change with a reason, or reject. Then export the approved results.</span>
        </div>
      </figcaption>
    </Reveal>
  );
};
