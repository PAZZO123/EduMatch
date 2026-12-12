import React from "react";
import placementTeam from "../../assets/images/placement-team.webp";
import { AI_DOES, JOURNEY, RULES_DO } from "./content";
import { Icon } from "./icons";
import { Reveal } from "./Reveal";
import { StageArt, type StageKind } from "./StageArt";
import { PageIntro } from "./ui";

const STAGE_ART: StageKind[] = ["cohort", "rules", "proposals", "approve"];

const Ticks: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="lp-ticks">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export const HowItWorksPage: React.FC = () => (
  <>
    <PageIntro
      title={
        <>
          From student potential to <em>a suitable school.</em>
        </>
      }
    >
      Turn results, choices and school capacity into placement proposals your team can understand and review.
    </PageIntro>

    <div className="lp-container">
      <Reveal as="figure" className="lp-photo lp-photo--wide">
        <img
          src={placementTeam}
          alt="Secondary school students in light blue uniforms looking at a laptop and notebooks together on a school campus"
          width={1376}
          height={768}
          decoding="async"
        />
      </Reveal>
    </div>

    {/* One continuous route. Each stage has its own illustration, joined by the same dashed line. */}
    <section className="lp-section" aria-labelledby="stages-title">
      <div className="lp-container">
        <Reveal className="lp-head-wide">
          <h2 id="stages-title" className="lp-display">
            Four steps. <em>Clearer decisions.</em>
          </h2>
          <p className="lp-lead">AI supports the process. Your placement team keeps control of the outcome.</p>
        </Reveal>

        <ol className="lp-stages">
          {JOURNEY.map((step, i) => (
            <Reveal as="li" className="lp-stage" key={step.title}>
              <div className="lp-stage-art">
                <StageArt kind={STAGE_ART[i]} />
              </div>
              <span className="lp-stage-node" aria-hidden="true">
                {i + 1}
              </span>
              <div className="lp-stage-copy">
                <h3>{step.title}</h3>
                <p>{step.long}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>

    <section className="lp-section lp-section--tint" aria-labelledby="ai-title">
      <div className="lp-container">
        <Reveal className="lp-head-wide">
          <h2 id="ai-title" className="lp-display">
            Rules decide. <em>AI supports.</em>
          </h2>
          <p className="lp-lead">The AI has one narrow job. Everything else follows rules your team can read and check.</p>
        </Reveal>
        <div className="lp-versus">
          <Reveal className="lp-versus-side">
            <h3>
              <Icon name="rules" size={28} /> The rules engine
            </h3>
            <Ticks items={RULES_DO} />
          </Reveal>
          <Reveal className="lp-versus-side" delay={1}>
            <h3>
              <Icon name="insight" size={28} /> The AI
            </h3>
            <Ticks items={AI_DOES} />
          </Reveal>
        </div>
      </div>
    </section>
  </>
);
