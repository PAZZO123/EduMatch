import React from "react";
import { DECISION_PATH } from "./content";
import { Glyph, type GlyphName } from "./Glyphs";
import { Reveal } from "./Reveal";

const GLYPH_FOR: Record<string, GlyphName> = { rules: "checks", insight: "alternatives", approve: "approval" };

/**
 * Who decides what, drawn as the process itself: three stations joined by one dashed route. Rules decide first,
 * AI supports only when a listed choice cannot be met, and a person approves at the end.
 */
export const DecisionPath: React.FC = () => (
  <ol className="lp-flow3">
    {DECISION_PATH.map((stop, i) => (
      <Reveal as="li" className="lp-flow3-step" delay={i} key={stop.title}>
        <Glyph name={GLYPH_FOR[stop.icon]} className="lp-flow3-glyph" />
        <div className="lp-flow3-copy">
          <h3>{stop.title}</h3>
          <p>{stop.text}</p>
        </div>
      </Reveal>
    ))}
  </ol>
);
