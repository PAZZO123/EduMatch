import React from "react";
import { JOURNEY } from "./content";
import { Reveal } from "./Reveal";

/** The compact route on the home page: four stations on one dashed line. */
export const Journey: React.FC = () => (
  <ol className="lp-journey">
    {JOURNEY.map((step, i) => (
      <Reveal as="li" className="lp-journey-step" delay={i} key={step.title}>
        <span className="lp-journey-mark" aria-hidden="true">
          <i />
        </span>
        <div className="lp-journey-copy">
          <h3>{step.title}</h3>
          <p>{step.short}</p>
        </div>
      </Reveal>
    ))}
  </ol>
);
