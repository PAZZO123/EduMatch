import React from "react";
import { WEIGHED } from "./content";
import { PlacementReports } from "./PlacementReports";
import { DecisionPath } from "./DecisionPath";
import { Glyph } from "./Glyphs";
import { Hero } from "./Hero";
import { Journey } from "./Journey";
import { Reveal } from "./Reveal";
import { Safeguards } from "./Safeguards";
import { ArrowLink } from "./ui";

export const HomePage: React.FC<{ onExplorePlatform: () => void }> = ({ onExplorePlatform }) => (
  <>
    <Hero onExplorePlatform={onExplorePlatform} />

    {/* Value proposition: the process itself is the visual. Three stations, one route. */}
    <section className="lp-section lp-intro" aria-labelledby="intro-title">
      <div className="lp-container">
        <Reveal className="lp-intro-head">
          <h2 id="intro-title" className="lp-display">
            A clearer process. <em>A considered decision.</em>
          </h2>
          <div>
            <p className="lp-lead">
              Bring student records, school information and placement rules together. Rules, AI and people each have
              a clear role, so every placement can be understood and reviewed.
            </p>
          </div>
        </Reveal>
        <DecisionPath />
      </div>
    </section>

    {/* The challenge: four things every placement weighs, then a worked example to step through */}
    <section className="lp-section lp-section--tint lp-challenge" aria-labelledby="challenge-title">
      <div className="lp-container">
        <Reveal className="lp-head-wide">
          <h2 id="challenge-title" className="lp-display">
            Many moving parts. <em>One fair decision.</em>
          </h2>
          <p className="lp-lead">
            Every placement weighs four things, and the outcome has to be explained afterwards.
          </p>
        </Reveal>
        <ul className="lp-weighed">
          {WEIGHED.map((item, i) => (
            <Reveal as="li" delay={i} key={item.word}>
              <Glyph name={item.glyph} className="lp-weighed-glyph" />
              <h3>{item.word}</h3>
              <p>{item.line}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>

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
          <ArrowLink href="#how-it-works">See the full process</ArrowLink>
        </Reveal>
        <Journey />
      </div>
    </section>

    {/* Safeguards: verified facts about the build */}
    <section className="lp-facts-band lp-on-dark" aria-labelledby="facts-title">
      <div className="lp-container">
        <Reveal className="lp-facts-head">
          <h2 id="facts-title" className="lp-display">
            Checked, <em>not assumed.</em>
          </h2>
        </Reveal>
        <Safeguards />
      </div>
    </section>
  </>
);
