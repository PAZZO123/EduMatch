import React from "react";
import studentsPhoto from "../../assets/images/students-learning.webp";
import { STAKEHOLDERS, WEIGHED } from "./content";
import { CapabilityIndex } from "./CapabilityIndex";
import { DecisionPath } from "./DecisionPath";
import { Hero } from "./Hero";
import { Journey } from "./Journey";
import { Reveal } from "./Reveal";
import { Safeguards } from "./Safeguards";
import { SeatWalkthrough } from "./SeatWalkthrough";
import { ArrowLink, Kicker } from "./ui";

export const HomePage: React.FC<{ onExplorePlatform: () => void }> = ({ onExplorePlatform }) => (
  <>
    <Hero onExplorePlatform={onExplorePlatform} />

    {/* Value proposition: one statement, one route with three stations */}
    <section className="lp-section lp-intro" aria-labelledby="intro-title">
      <div className="lp-container lp-split lp-split--intro">
        <Reveal className="lp-intro-copy">
          <Kicker>Opportunity begins with a good match</Kicker>
          <h2 id="intro-title" className="lp-display">
            A clearer process. <em>A considered decision.</em>
          </h2>
          <p className="lp-lead">
            Bring student records, school information and placement rules together. Rules, AI and people each have
            a clear role, so every placement can be understood and reviewed.
          </p>
          <div className="lp-links">
            <ArrowLink href="#how-it-works">Discover how it works</ArrowLink>
            <ArrowLink href="#our-approach">Explore our approach</ArrowLink>
          </div>
        </Reveal>
        <DecisionPath />
      </div>
    </section>

    {/* The challenge, with a worked example the visitor can step through */}
    <section className="lp-section lp-section--tint lp-challenge" aria-labelledby="challenge-title">
      <div className="lp-container lp-split lp-split--challenge">
        <Reveal className="lp-challenge-copy">
          <Kicker>The challenge</Kicker>
          <h2 id="challenge-title" className="lp-display">
            Many moving parts. <em>One fair decision.</em>
          </h2>
          <p className="lp-lead">
            Every placement weighs four things, and the outcome has to be explained afterwards.
          </p>
          <dl className="lp-weighed">
            {WEIGHED.map((item) => (
              <div key={item.word}>
                <dt>{item.word}</dt>
                <dd>{item.line}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={1}>
          <SeatWalkthrough />
        </Reveal>
      </div>
    </section>

    {/* Capabilities as an index beside a sample proposal */}
    <section className="lp-section" aria-labelledby="capabilities-title">
      <div className="lp-container">
        <Reveal className="lp-head-wide">
          <h2 id="capabilities-title" className="lp-display">
            Everything a placement team needs, <em>from upload to export.</em>
          </h2>
        </Reveal>
        <CapabilityIndex />
      </div>
    </section>

    {/* Process overview as a route */}
    <section className="lp-section lp-section--route" aria-labelledby="route-title">
      <div className="lp-container">
        <Reveal className="lp-route-head">
          <h2 id="route-title" className="lp-display lp-display--sm">
            Four steps from file to <em>final decision.</em>
          </h2>
          <ArrowLink href="#how-it-works">See the full process</ArrowLink>
        </Reveal>
        <Journey />
      </div>
    </section>

    {/* Benefits as a split composition */}
    <section className="lp-people" aria-labelledby="people-title">
      <Reveal className="lp-people-photo">
        <img
          src={studentsPhoto}
          alt="Three secondary school students smiling as they study together at a library table"
          width={1000}
          height={747}
          loading="lazy"
          decoding="async"
        />
      </Reveal>
      <div className="lp-people-panel lp-on-dark">
        <Reveal>
          <h2 id="people-title" className="lp-display lp-display--sm">
            Clarity for everyone <em>involved.</em>
          </h2>
        </Reveal>
        <ul>
          {STAKEHOLDERS.map((item, i) => (
            <Reveal as="li" delay={i + 1} key={item.who}>
              <span>{item.who}</span>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>

    {/* Safeguards: verified facts about the build */}
    <section className="lp-facts-band lp-on-dark" aria-labelledby="facts-title">
      <div className="lp-container">
        <Reveal className="lp-facts-head">
          <Kicker>Facts about the demo build</Kicker>
          <h2 id="facts-title" className="lp-display lp-display--sm">
            Checked, <em>not assumed.</em>
          </h2>
        </Reveal>
        <Safeguards />
        <p className="lp-facts-note">
          The demo uses synthetic data and demo policy. These figures describe the build, not real placement results.
        </p>
      </div>
    </section>
  </>
);
