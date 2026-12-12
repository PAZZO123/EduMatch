import React from "react";
import type { Sample } from "./content";

export type ReportVariant = "rules" | "ai" | "review";

/**
 * Each variant carries a status word, a short description and a mark. The mark and the stamp outline differ per
 * variant as well as the colour, so the meaning survives a grayscale print.
 */
const VARIANTS: Record<ReportVariant, { mark: React.ReactNode }> = {
  rules: {
    mark: <path d="M3.5 8.5l3 3 6-7" />,
  },
  ai: {
    mark: <path d="M8 2.5l1.6 3.9 3.9 1.6-3.9 1.6L8 13.5 6.4 9.6 2.5 8l3.9-1.6z" />,
  },
  review: {
    mark: (
      <>
        <circle cx="8" cy="5.5" r="2.4" />
        <path d="M3.5 13c0-2.6 2-4 4.5-4s4.5 1.4 4.5 4" />
      </>
    ),
  },
};

/** The sample data keys its third outcome "open". Map the data key to a display variant without changing the data. */
export const variantFor = (key: string): ReportVariant => (key === "ai" ? "ai" : key === "open" ? "review" : "rules");

interface PlacementReportProps {
  sample: Sample;
  variant: ReportVariant;
}

/** One compact, printable placement record with a status stamp. */
export const PlacementReport: React.FC<PlacementReportProps> = ({ sample, variant }) => {
  const { mark } = VARIANTS[variant];
  const titleId = `report-${sample.key}`;
  return (
    <article className={`rp rp--${variant}`} aria-labelledby={titleId}>
      <p className="rp-stamp" id={titleId}>
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          {mark}
        </svg>
        {sample.tab}
      </p>

      <p className="rp-meta">
        {sample.student} <i aria-hidden="true">/</i> Score {sample.score} <i aria-hidden="true">/</i> {sample.status}
      </p>

      <div className="rp-body">
        <p className="rp-label">Proposed school</p>
        <p className="rp-school">{sample.placedAt}</p>
        <p className="rp-how">{sample.how}</p>
        <p className="rp-reason">{sample.reason}</p>
      </div>

      <p className="rp-next">
        <span>Next</span> {sample.next}
      </p>
    </article>
  );
};
