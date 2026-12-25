import React from "react";
import { AI_DOES, JOURNEY, RULES_DO } from "./content";
import { Icon } from "./icons";
import { Journey } from "./Journey";
import { PlacementReports } from "./PlacementReports";
import { Photo } from "./Photo";
import { PHOTOS } from "./photos";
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
        <Photo
          photo={PHOTOS.computerLab}
          alt="Students in white shirts and navy ties working on laptops at their desks in a bright classroom"
          sizes="(min-width: 1200px) 1120px, calc(100vw - 40px)"
          priority
        />
      </Reveal>
    </div>

    {/* The three placement outcomes as report slips */}
    <section className="lp-section" aria-labelledby="capabilities-title">
      <div className="lp-container">
        <Reveal className="lp-head-wide">
          <h2 id="capabilities-title" className="lp-display">
            Everything a placement team needs, <em>from upload to export.</em>
          </h2>
        </Reveal>
        <PlacementReports />
      </div>
    </section>

    {/* Process overview as a route */}
    <section className="lp-section lp-section--route" aria-labelledby="route-title">
      <div className="lp-container">
        <Reveal className="lp-route-head">
          <h2 id="route-title" className="lp-display">
            Four steps from file to <em>final decision.</em>
          </h2>
        </Reveal>
        <Journey />
      </div>
    </section>

    {/* One continuous route. Each stage has its own illustration, joined by the same dashed line. */}
    <section className="lp-section" aria-labelledby="stages-title">
      <div className="lp-container">
        <Reveal className="lp-head-wide">
          <h2 id="stages-title" className="lp-display">
            Four steps. <em>Clearer decisions.</em>
          </h2>
          <p className="lp-lead">
            The model is used only for alternative schools. Your placement team checks and approves the results.
          </p>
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
            Rules do the placing. <em>The model fills the gaps.</em>
          </h2>
          <p className="lp-lead">
            The model is only used when none of a student’s ranked choices can be met. Everything else follows rules your
            team can read and check.
          </p>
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
