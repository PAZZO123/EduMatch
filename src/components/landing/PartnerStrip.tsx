import React from "react";
import nesaLogo from "../../assets/images/partner-nesa.png";
import unipodLogo from "../../assets/images/partner-unipod.png";
import { Reveal } from "./Reveal";

export interface Partner {
  name: string;
  logo: string;
  width: number;
  height: number;
  /** Rendered height in px. The official artwork is never recoloured or stretched; sizes only balance the two. */
  display: number;
}

export const PARTNERS: Partner[] = [
  { name: "UniPod, powered by Timbuktoo", logo: unipodLogo, width: 353, height: 131, display: 76 },
  { name: "National Examination and School Inspection Authority (NESA)", logo: nesaLogo, width: 246, height: 148, display: 100 },
];

/** A quiet line of institutional recognition: one sentence and the partners' official logos. */
export const PartnerStrip: React.FC<{ statement?: string; partners?: Partner[] }> = ({
  statement = "Developed in collaboration with UNIPOD Kigali and NESA",
  partners = PARTNERS,
}) => (
  <aside className="lp-partners" aria-label="Partners">
    <Reveal as="p">{statement}</Reveal>
    <ul>
      {partners.map((partner, i) => (
        <Reveal as="li" delay={2 + i * 2} key={partner.name}>
          <img
            src={partner.logo}
            alt={partner.name}
            width={partner.width}
            height={partner.height}
            style={{ "--logo-h": `${partner.display}px`, "--float-i": i } as React.CSSProperties}
            loading="lazy"
            decoding="async"
          />
        </Reveal>
      ))}
    </ul>
  </aside>
);
