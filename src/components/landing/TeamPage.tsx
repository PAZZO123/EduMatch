import React from "react";
import { TEAM } from "./content";
import { TeamMember } from "./TeamMember";
import { PageIntro } from "./ui";

/** Reached at /dev only. It is left out of the header and footer navigation on purpose. */
export const TeamPage: React.FC = () => (
  <>
    <PageIntro
      title={
        <>
          The people behind <em>EduMatch AI.</em>
        </>
      }
    >
      Five people, each responsible for a clear part of the work.
    </PageIntro>

    <section className="lp-team" aria-label="Team members">
      <div className="lp-container">
        <ul className="lp-team-list">
          {TEAM.map((person, index) => (
            <TeamMember key={person.familyName} person={person} step={index} />
          ))}
        </ul>
      </div>
    </section>
  </>
);
