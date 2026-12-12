import React from "react";
import classroom from "../../assets/images/classroom.webp";
import studentsWalking from "../../assets/images/students-walking.webp";
import { OPENNESS, PRINCIPLES } from "./content";
import { Icon } from "./icons";
import { Reveal } from "./Reveal";
import { PageIntro } from "./ui";

export const ApproachPage: React.FC = () => (
  <>
    <PageIntro
      title={
        <>
          Built around students. <em>Led by people.</em>
        </>
      }
    >
      School placement deserves care, consistency and accountability. We design technology to help placement teams
      make informed decisions.
    </PageIntro>

    <div className="lp-container">
      <Reveal as="figure" className="lp-photo lp-photo--wide">
        <img
          src={studentsWalking}
          alt="Six students in navy uniforms walking together across a school courtyard, carrying their books"
          width={1376}
          height={768}
          decoding="async"
        />
      </Reveal>
    </div>

    {/* Principles: a tall photograph beside three plain statements */}
    <section className="lp-section" aria-labelledby="principles-title">
      <div className="lp-container lp-split lp-split--approach">
        <Reveal as="figure" className="lp-photo lp-photo--tall">
          <img
            src={classroom}
            alt="Students in maroon uniforms reading and writing at wooden desks in a bright classroom"
            width={1200}
            height={896}
            loading="lazy"
            decoding="async"
          />
        </Reveal>
        <div className="lp-approach-copy">
          <Reveal>
            <h2 id="principles-title" className="lp-display">
              Support you <em>can understand.</em>
            </h2>
          </Reveal>
          <ul className="lp-principles">
            {PRINCIPLES.map((item, i) => (
              <Reveal as="li" delay={i} key={item.title}>
                <Icon name={item.icon} size={32} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section className="lp-section lp-section--tint" aria-labelledby="open-title">
      <div className="lp-container">
        <Reveal className="lp-head-wide">
          <h2 id="open-title" className="lp-display">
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
