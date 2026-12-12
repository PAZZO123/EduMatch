import React from "react";
import { AI_DOES, RULES_DO } from "./content";
import { Icon } from "./icons";
import { Journey } from "./Journey";
import { PlacementFlow } from "./PlacementFlow";
import { Reveal } from "./Reveal";
import { Kicker, PageIntro } from "./ui";

const Tick: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="lp-ticks">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export const HowItWorksPage: React.FC = () => (
  <>
    <PageIntro kicker="How it works" title={<>From student potential to <em>a suitable school.</em></>}>
      Turn results, choices and school capacity into placement proposals your team can understand and review.
    </PageIntro>

    <div className="lp-container lp-flow-wrap">
      <PlacementFlow />
    </div>

    <section className="lp-section" aria-labelledby="workflow-title">
      <div className="lp-container lp-split lp-split--story">
        <Reveal className="lp-story-head">
          <Kicker>One connected workflow</Kicker>
          <h2 id="workflow-title" className="lp-display lp-display--sm">
            Four steps. <em>Clearer decisions.</em>
          </h2>
          <p className="lp-lead">AI supports the process. Your placement team keeps control of the outcome.</p>
        </Reveal>
        <Journey variant="story" />
      </div>
    </section>

    <section className="lp-section lp-section--tint" aria-labelledby="ai-title">
      <div className="lp-container">
        <Reveal className="lp-head-wide">
          <Kicker>Where AI fits</Kicker>
          <h2 id="ai-title" className="lp-display lp-display--sm">
            Rules decide. <em>AI supports.</em>
          </h2>
          <p className="lp-lead">
            The AI has one narrow job. Everything else follows rules your team can read and check.
          </p>
        </Reveal>
        <div className="lp-versus">
          <Reveal className="lp-versus-side">
            <h3>
              <Icon name="rules" size={30} /> The rules engine
            </h3>
            <Tick items={RULES_DO} />
          </Reveal>
          <Reveal className="lp-versus-side" delay={1}>
            <h3>
              <Icon name="insight" size={30} /> The AI
            </h3>
            <Tick items={AI_DOES} />
          </Reveal>
        </div>
      </div>
    </section>
  </>
);
