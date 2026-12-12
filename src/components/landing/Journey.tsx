import React from "react";
import { JOURNEY } from "./content";
import { Icon } from "./icons";
import { Reveal } from "./Reveal";

interface JourneyProps {
  /** `route` is the compact home overview; `story` is the full vertical version for How it works. */
  variant?: "route" | "story";
}

export const Journey: React.FC<JourneyProps> = ({ variant = "route" }) => (
  <ol className={`lp-journey lp-journey--${variant}`}>
    {JOURNEY.map((step, i) => (
      <Reveal as="li" className="lp-journey-step" delay={i} key={step.title}>
        <span className="lp-journey-mark" aria-hidden="true">
          {variant === "story" ? <b>{i + 1}</b> : <i />}
        </span>
        <div className="lp-journey-copy">
          {variant === "route" && <span className="lp-journey-count">Step {i + 1}</span>}
          <h3>{step.title}</h3>
          <p>{variant === "story" ? step.long : step.short}</p>
        </div>
        {variant === "story" && (
          <span className="lp-journey-icon">
            <Icon name={step.icon} size={44} />
          </span>
        )}
      </Reveal>
    ))}
  </ol>
);
