import React from "react";
import { OPENNESS, PRINCIPLES } from "./content";
import { Icon } from "./icons";
import { Reveal } from "./Reveal";
import { Kicker, PageIntro } from "./ui";

export const ApproachPage: React.FC = () => (
  <>
    <PageIntro kicker="Our approach" title={<>Built around students. <em>Led by people.</em></>}>
      School placement deserves care, consistency and accountability. We design technology to help placement teams
      make informed decisions.
    </PageIntro>

    <section className="lp-section" aria-labelledby="principles-title">
      <div className="lp-container">
        <Reveal className="lp-head-wide">
          <Kicker>Our guiding principles</Kicker>
          <h2 id="principles-title" className="lp-display lp-display--sm">
            Support you <em>can understand.</em>
          </h2>
        </Reveal>
        <ul className="lp-principles">
          {PRINCIPLES.map((item, i) => (
            <Reveal as="li" delay={i} key={item.title}>
              <Icon name={item.icon} size={40} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>

    <section className="lp-section lp-section--tint" aria-labelledby="open-title">
      <div className="lp-container">
        <Reveal className="lp-head-wide">
          <Kicker>Straight talk</Kicker>
          <h2 id="open-title" className="lp-display lp-display--sm">
            What we are <em>open about.</em>
          </h2>
        </Reveal>
        <div className="lp-open">
          {OPENNESS.map((item, i) => (
            <Reveal delay={i} key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="lp-section lp-quote" aria-labelledby="future-title">
      <div className="lp-container">
        <Reveal>
          <Kicker>A student centered view</Kicker>
          <h2 id="future-title" className="lp-display">
            Every record represents <em>a future.</em>
          </h2>
          <p className="lp-lead">
            Academic results are one part of the picture. Student choices, available school places and clear rules help
            your team consider suitable opportunities with care.
          </p>
        </Reveal>
      </div>
    </section>
  </>
);
