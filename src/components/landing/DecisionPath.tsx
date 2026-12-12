import React from "react";
import { DECISION_PATH } from "./content";
import { Icon } from "./icons";
import { Reveal } from "./Reveal";

/**
 * Who decides what, drawn as one route with three stations. The line between stations is the placement itself:
 * it passes the rules, may be helped by AI, and ends with a person.
 */
export const DecisionPath: React.FC = () => (
  <ol className="lp-path">
    {DECISION_PATH.map((stop, i) => (
      <Reveal as="li" className={`lp-path-stop lp-path-stop--${stop.icon}`} delay={i} key={stop.title}>
        <span className="lp-path-node">
          <Icon name={stop.icon} size={26} />
        </span>
        <div>
          <span className="lp-path-tag">{stop.tag}</span>
          <h3>{stop.title}</h3>
          <p>{stop.text}</p>
        </div>
      </Reveal>
    ))}
  </ol>
);
