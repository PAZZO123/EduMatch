import React, { useState } from "react";
import { CAPABILITIES, SAMPLES } from "./content";
import { Icon } from "./icons";
import { Reveal } from "./Reveal";

/** A sample proposal, shaped like the paper slip an officer would review. Tabs switch between three real outcomes. */
const ProposalSlip: React.FC = () => {
  const [index, setIndex] = useState(0);
  const sample = SAMPLES[index];
  return (
    <figure className="lp-slip">
      <div className="lp-slip-tabs" role="tablist" aria-label="Sample proposals">
        {SAMPLES.map((s, i) => (
          <button
            key={s.key}
            id={`slip-tab-${s.key}`}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls="slip-panel"
            className={i === index ? "is-active" : ""}
            onClick={() => setIndex(i)}
          >
            {s.tab}
          </button>
        ))}
      </div>

      <div
        id="slip-panel"
        role="tabpanel"
        aria-labelledby={`slip-tab-${sample.key}`}
        className="lp-slip-sheet"
        key={sample.key}
      >
        <div className="lp-slip-top">
          <span className={`lp-stamp${sample.key === "open" ? " is-open" : ""}`}>{sample.status}</span>
          <span className="lp-slip-who">
            {sample.student} <small>score {sample.score}</small>
          </span>
        </div>
        <dl className="lp-slip-rows">
          <div>
            <dt>Proposed school</dt>
            <dd className="lp-slip-school">{sample.placedAt}</dd>
          </div>
          <div>
            <dt>How</dt>
            <dd>{sample.how}</dd>
          </div>
          <div>
            <dt>Reason</dt>
            <dd>{sample.reason}</dd>
          </div>
          <div>
            <dt>Next</dt>
            <dd>{sample.next}</dd>
          </div>
        </dl>
      </div>
      <figcaption>Examples from the six student demo, which uses synthetic data.</figcaption>
    </figure>
  );
};

export const CapabilityIndex: React.FC = () => (
  <div className="lp-split lp-split--index">
    <ul className="lp-index">
      {CAPABILITIES.map((item, i) => (
        <Reveal as="li" className="lp-index-row" delay={i % 3} key={item.title}>
          <Icon name={item.icon} size={28} />
          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </Reveal>
      ))}
    </ul>
    <Reveal className="lp-slip-wrap" delay={1}>
      <ProposalSlip />
    </Reveal>
  </div>
);
