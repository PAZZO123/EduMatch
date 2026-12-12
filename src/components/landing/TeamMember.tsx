import React from "react";
import type { TeamPerson } from "./content";
import { Reveal } from "./Reveal";
import { TeamMark } from "./TeamMark";

/**
 * One row of the team list. Each row starts a step further in than the one above, which draws the same
 * staircase that closes the home hero.
 */
export const TeamMember: React.FC<{ person: TeamPerson; step: number }> = ({ person, step }) => (
  <Reveal as="li" className="lp-member" delay={step} style={{ "--step": step } as React.CSSProperties}>
    <TeamMark name={person.mark} />
    <h2 className="lp-member-name">
      <span>{person.familyName}</span> {person.givenNames}
    </h2>
    <p className="lp-member-role">{person.role}</p>
  </Reveal>
);
