import React from "react";
import { SAMPLES } from "./content";
import { PlacementReport, variantFor } from "./PlacementReport";
import { Reveal } from "./Reveal";

/** The three placement outcomes as report slips, one per sample proposal from the six student demo. */
export const PlacementReports: React.FC = () => (
  <div className="lp-reports">
    {SAMPLES.map((sample, i) => (
      <Reveal key={sample.key} delay={i}>
        <PlacementReport sample={sample} variant={variantFor(sample.key)} />
      </Reveal>
    ))}
  </div>
);
