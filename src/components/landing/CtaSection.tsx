import React from "react";
import studentsGroup from "../../assets/images/students-group.webp";
import { LandingButton } from "./ui";
import { Reveal } from "./Reveal";

interface CtaSectionProps {
  onExplorePlatform: () => void;
  /** The quieter second action; differs per page so it never points at the page you are on. */
  secondary: { href: string; label: string };
}

/** Closing call to action: a short statement and two actions over a dimmed photograph of students. */
export const CtaSection: React.FC<CtaSectionProps> = ({ onExplorePlatform, secondary }) => (
  <section className="lp-cta" aria-labelledby="cta-title">
    <img className="lp-cta-bg" src={studentsGroup} alt="" width={638} height={480} loading="lazy" decoding="async" />
    <div className="lp-cta-dim" aria-hidden="true" />
    <div className="lp-container lp-cta-inner">
      <Reveal className="lp-cta-copy">
        <h2 id="cta-title">
          Make the next <em>placement</em> count.
        </h2>
        <p>Bring clarity to your team’s O’Level placement.</p>
        <div className="lp-cta-actions">
          <LandingButton variant="light" arrow onClick={onExplorePlatform}>
            Open the platform
          </LandingButton>
          <LandingButton variant="outline-light" href={secondary.href}>
            {secondary.label}
          </LandingButton>
        </div>
      </Reveal>
    </div>
  </section>
);
