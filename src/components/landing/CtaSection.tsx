import React from "react";
import { LandingButton } from "./ui";
import { Reveal } from "./Reveal";

interface CtaSectionProps {
  onExplorePlatform: () => void;
  /** The quieter second action; differs per page so it never points at the page you are on. */
  secondary: { href: string; label: string };
}

/** Closing call to action: a light blue band with a rising stair of seats, the brand's pathway motif. */
export const CtaSection: React.FC<CtaSectionProps> = ({ onExplorePlatform, secondary }) => (
  <section className="lp-cta" aria-labelledby="cta-title">
    <span className="lp-cta-stairs" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
    </span>
    <div className="lp-container lp-cta-inner">
      <Reveal>
        <h2 id="cta-title">
          Make the next <em>placement</em> count.
        </h2>
        <p>Bring clarity to your team’s O’Level placement.</p>
        <div className="lp-cta-actions">
          <LandingButton arrow onClick={onExplorePlatform}>
            Open the platform
          </LandingButton>
          <LandingButton variant="secondary" href={secondary.href}>
            {secondary.label}
          </LandingButton>
        </div>
      </Reveal>
    </div>
  </section>
);
