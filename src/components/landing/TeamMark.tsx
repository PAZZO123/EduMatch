import React from "react";
import type { TeamMarkName } from "./content";

/**
 * A line drawing for each part of the work. These stand for responsibilities, not for people, so they can never
 * be mistaken for portraits. Same language as the home page glyphs: open line work with one accent shape.
 */

const line = { className: "tm-line", pathLength: 1 };

const MARKS: Record<TeamMarkName, React.ReactNode> = {
  // A page being read, and a pointer on it
  experience: (
    <>
      <rect {...line} x="12" y="14" width="56" height="68" rx="8" />
      <path {...line} d="M24 32h32M24 46h24M24 60h14" />
      <path className="tm-accent" d="M50 52l34 13-15 5-6 15z" />
    </>
  ),
  // Records joined into a rising line
  data: (
    <>
      <path {...line} d="M14 14v68h70" />
      <path {...line} d="M26 66l18-20 16 10 20-32" />
      <circle {...line} cx="26" cy="66" r="5" />
      <circle {...line} cx="44" cy="46" r="5" />
      <circle {...line} cx="60" cy="56" r="5" />
      <circle className="tm-accent" cx="80" cy="24" r="9" />
    </>
  ),
  // Stacked servers
  backend: (
    <>
      <rect {...line} x="14" y="14" width="68" height="20" rx="7" />
      <rect {...line} x="14" y="40" width="68" height="20" rx="7" />
      <rect {...line} x="14" y="66" width="68" height="20" rx="7" />
      <path {...line} d="M48 24h22M48 50h22M48 76h22" />
      <circle className="tm-accent" cx="28" cy="24" r="5" />
      <circle className="tm-accent" cx="28" cy="50" r="5" />
      <circle className="tm-accent" cx="28" cy="76" r="5" />
    </>
  ),
  // A screen of school seats
  features: (
    <>
      <rect {...line} x="10" y="16" width="76" height="64" rx="9" />
      <path {...line} d="M10 32h76M20 24h2M29 24h2" />
      <rect {...line} x="22" y="43" width="13" height="11" rx="3" />
      <rect className="tm-accent" x="42" y="43" width="13" height="11" rx="3" />
      <rect {...line} x="62" y="43" width="13" height="11" rx="3" />
      <rect {...line} x="22" y="61" width="13" height="11" rx="3" />
      <rect {...line} x="42" y="61" width="13" height="11" rx="3" />
      <rect {...line} x="62" y="61" width="13" height="11" rx="3" />
    </>
  ),
  // A shield that has passed its check
  quality: (
    <>
      <path {...line} d="M48 10l32 12v24c0 20-13 33-32 40-19-7-32-20-32-40V22z" />
      <circle className="tm-accent" cx="48" cy="46" r="17" />
      <path className="tm-on-accent" pathLength="1" d="M40 46l6 6 11-12" />
    </>
  ),
};

export const TeamMark: React.FC<{ name: TeamMarkName }> = ({ name }) => (
  <svg className="tm" viewBox="0 0 96 96" aria-hidden="true" focusable="false">
    {MARKS[name]}
  </svg>
);
