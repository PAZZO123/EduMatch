import React from "react";
import { MODEL_ERRORS } from "./content";
import { Reveal } from "./Reveal";

const MAX_ERROR = 9;

/** Bold numerals, each with a small picture of what the number counts. */
export const Safeguards: React.FC = () => (
  <div className="lp-facts">
    <Reveal className="lp-fact">
      <span className="lp-fact-num">3</span>
      <div className="lp-fact-art lp-fact-seats" aria-hidden="true">
        <span>1</span>
        <span>2</span>
        <span>3</span>
      </div>
      <strong>Ranked choices per student</strong>
      <p>Tried in order before anything else is considered.</p>
    </Reveal>

    <Reveal className="lp-fact" delay={1}>
      <span className="lp-fact-num">4</span>
      <ul className="lp-fact-art lp-fact-ticks" aria-hidden="true">
        {["Capacity", "Eligibility", "One seat each", "Preferences"].map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <strong>Hard constraints checked again</strong>
      <p>Every plan is rechecked independently before it is saved.</p>
    </Reveal>

    <Reveal className="lp-fact" delay={2}>
      <span className="lp-fact-num">8</span>
      <div className="lp-fact-art lp-fact-dots" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>
      <strong>Acceptance checks built in</strong>
      <p>Run them live from the platform, against a temporary copy.</p>
    </Reveal>

    <Reveal className="lp-fact lp-fact--wide" delay={3}>
      <span className="lp-fact-num">7</span>
      <ul className="lp-fact-art lp-fact-bars" aria-label="Share of first picks ranked wrong, by model">
        {MODEL_ERRORS.map((m) => (
          <li key={m.name} title={`${m.name}: ${m.wrong}% wrong`}>
            <span className="lp-bar" style={{ "--h": `${Math.max((m.wrong / MAX_ERROR) * 100, 3)}%` } as React.CSSProperties} />
            <small>{m.wrong === 0 ? "0" : m.wrong}</small>
          </li>
        ))}
      </ul>
      <strong>Models compared</strong>
      <p>
        Bars show how often each model ranked a student's best school wrong on validation data. Linear Regression
        was never wrong because the demo target is a simple formula.
      </p>
    </Reveal>
  </div>
);
