import React from 'react';

/**
 * The animated scene on the sign in side panel. It follows one placement around a circle: student, results,
 * ranked choices, school, seats and approval, each feeding the AI in the middle. The icons are drawn for this
 * project and sit directly on the panel, with nothing behind them. Motion is all CSS (see `.aa-*` in auth.css),
 * so it can be paused with one class and is switched off for people who prefer reduced motion.
 */

const CENTRE = { x: 240, y: 220 };
const ORBIT = 165;
const SECONDS_PER_STEP = 1;
const ICON_SCALE = 1.15;

const point = (degrees: number, radius: number) => {
  const radians = (degrees * Math.PI) / 180;
  return {
    x: +(CENTRE.x + radius * Math.cos(radians)).toFixed(2),
    y: +(CENTRE.y + radius * Math.sin(radians)).toFixed(2),
  };
};

/** A line that draws itself in when the panel first appears. */
const line = { className: 'aa-line', pathLength: 1 };

const Student = () => (
  <>
    <circle {...line} cy="1" r="10" />
    <path {...line} d="M-21 31C-21 19-11 16 0 16s21 3 21 15" />
    <path {...line} d="M-21-19L0-28l21 9L0-10z" />
    <g className="aa-tassel">
      <path className="aa-bright" d="M17-17v12" />
      <circle className="aa-fill" cx="17" cy="-4" r="3" />
    </g>
  </>
);

const Results = () => (
  <>
    <path {...line} d="M-28 26h56" />
    <rect {...line} x="-24" y="0" width="13" height="26" rx="3" />
    <rect className="aa-fill aa-grow" x="-6.5" y="-18" width="13" height="44" rx="3" />
    <rect {...line} x="11" y="8" width="13" height="18" rx="3" />
  </>
);

const Choices = () => (
  <>
    {[-19, 0, 19].map(y => (
      <React.Fragment key={y}>
        <circle {...line} cx="-20" cy={y} r="7" />
        <path {...line} d={`M-6 ${y}h32`} />
      </React.Fragment>
    ))}
    <circle className="aa-fill aa-pick" cx="-20" cy="-19" r="7" />
  </>
);

const Building = () => (
  <>
    <path {...line} d="M-29-4L0-22 29-4" />
    <path {...line} d="M-22-6v34h44V-6" />
    <path {...line} d="M-6 28V14a6 6 0 0 1 12 0v14" />
    <path {...line} d="M-15 5h5M10 5h5M-15 15h5M10 15h5" />
    <path {...line} d="M0-22v-12" />
    <path className="aa-fill aa-flag" d="M1-34h14l-4 4.5 4 4.5H1z" />
  </>
);

const Seats = () => (
  <>
    {[-18, 4].flatMap((y, row) =>
      [-26, -7, 12].map((x, column) => (
        <React.Fragment key={`${x}:${y}`}>
          <rect
            className="aa-fill aa-seat"
            x={x}
            y={y}
            width="14"
            height="14"
            rx="4"
            style={{ animationDelay: `${(row * 3 + column) * 0.35}s` }}
          />
          <rect {...line} x={x} y={y} width="14" height="14" rx="4" />
        </React.Fragment>
      )),
    )}
    <path {...line} d="M-26 27h52" />
  </>
);

const Approval = () => (
  <>
    <circle {...line} cx="-13" cy="-11" r="10" />
    <path {...line} d="M-30 27C-30 11-23 6-13 6S4 11 4 27" />
    <circle className="aa-ring-accent" cx="17" cy="-3" r="14" />
    <path className="aa-sign" pathLength="1" d="M10-3l5 5 9-10" />
  </>
);

const NODES: { name: string; angle: number; Art: React.FC }[] = [
  { name: 'student', angle: -90, Art: Student },
  { name: 'results', angle: -30, Art: Results },
  { name: 'choices', angle: 30, Art: Choices },
  { name: 'school', angle: 90, Art: Building },
  { name: 'seats', angle: 150, Art: Seats },
  { name: 'approval', angle: 210, Art: Approval },
];

const SPARKS = [
  [72, 58],
  [408, 50],
  [420, 222],
  [60, 226],
  [152, 410],
  [334, 414],
];

const spark = (radius: number) =>
  `M0 ${-radius}Q${radius * 0.14} ${-radius * 0.14} ${radius} 0Q${radius * 0.14} ${radius * 0.14} 0 ${radius}` +
  `Q${-radius * 0.14} ${radius * 0.14} ${-radius} 0Q${-radius * 0.14} ${-radius * 0.14} 0 ${-radius}z`;

export const PlacementOrbit: React.FC<{ paused: boolean }> = ({ paused }) => (
  <svg className={`aa${paused ? ' is-paused' : ''}`} viewBox="52 12 376 420" aria-hidden="true" focusable="false">
    {/* The path a placement follows from one step to the next */}
    {NODES.map(({ name, angle }, index) => {
      const from = point(angle + 15, ORBIT);
      const to = point(angle + 45, ORBIT);
      const d = `M${from.x} ${from.y}A${ORBIT} ${ORBIT} 0 0 1 ${to.x} ${to.y}`;
      return (
        <g key={name}>
          <path className="aa-track" d={d} />
          <path
            className="aa-pulse aa-pulse--arc"
            pathLength="100"
            d={d}
            style={{ animationDelay: `${index * SECONDS_PER_STEP + 0.5}s` }}
          />
        </g>
      );
    })}

    {/* Each step feeding the AI */}
    {NODES.map(({ name, angle }, index) => {
      const from = point(angle, 124);
      const to = point(angle, 66);
      const d = `M${from.x} ${from.y}L${to.x} ${to.y}`;
      return (
        <g key={name}>
          <path className="aa-spoke" d={d} />
          <path
            className="aa-pulse aa-pulse--spoke"
            pathLength="100"
            d={d}
            style={{ animationDelay: `${index * SECONDS_PER_STEP}s` }}
          />
        </g>
      );
    })}

    <circle className="aa-dashed aa-turn" cx={CENTRE.x} cy={CENTRE.y} r="96" />
    <g className="aa-turn aa-turn--fast">
      <circle className="aa-fill" cx={CENTRE.x + 96} cy={CENTRE.y} r="4" />
      <circle className="aa-soft" cx={CENTRE.x - 96} cy={CENTRE.y} r="3" />
    </g>

    {/* The AI in the middle */}
    <circle className="aa-ripple" cx={CENTRE.x} cy={CENTRE.y} r="58" />
    <circle className="aa-ripple aa-ripple--late" cx={CENTRE.x} cy={CENTRE.y} r="58" />
    <circle className="aa-hub aa-turn aa-turn--back" cx={CENTRE.x} cy={CENTRE.y} r="58" />
    <g transform={`translate(${CENTRE.x} ${CENTRE.y})`}>
      <g transform="translate(0 -13)">
        <path className="aa-fill aa-core" d={spark(22)} />
      </g>
      <g transform="translate(20 -30)">
        <path className="aa-soft aa-twinkle" d={spark(7)} />
      </g>
      <text className="aa-label" y="28" textAnchor="middle">
        EduMatch AI
      </text>
    </g>

    {NODES.map(({ name, angle, Art }, index) => {
      const { x, y } = point(angle, ORBIT);
      return (
        <g key={name} transform={`translate(${x} ${y}) scale(${ICON_SCALE})`}>
          <g className="aa-float" style={{ animationDelay: `${-index * 1.1}s` }}>
            <g className={`aa-icon aa-icon--${name}`} style={{ animationDelay: `${index * SECONDS_PER_STEP}s` }}>
              <Art />
            </g>
          </g>
        </g>
      );
    })}

    {SPARKS.map(([x, y], index) => (
      <g key={`${x}:${y}`} transform={`translate(${x} ${y})`}>
        <path className="aa-soft aa-twinkle" d={spark(index % 2 ? 5 : 8)} style={{ animationDelay: `${index * 0.6}s` }} />
      </g>
    ))}
  </svg>
);

/** The small shield beside "AI assisted. Human approved." */
export const ShieldMark: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="aa-shield">
    <path d="M12 2.5l8 3v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6z" />
    <path d="M8 12l3 3 5.5-6" />
  </svg>
);
