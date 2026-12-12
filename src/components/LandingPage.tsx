import React from "react";
import { ApproachPage } from "./landing/ApproachPage";
import { CtaSection } from "./landing/CtaSection";
import { HomePage } from "./landing/HomePage";
import { HowItWorksPage } from "./landing/HowItWorksPage";
import { SiteFooter } from "./landing/SiteFooter";
import { SiteHeader } from "./landing/SiteHeader";
import { useDocumentTitle, useHashPage } from "./landing/hooks";
import type { LandingPageId } from "./landing/content";
import "./landing/landing.css";

interface LandingPageProps {
  onExplorePlatform: () => void;
  onSignIn: () => void;
}

const PAGE_TITLES: Record<LandingPageId, string> = {
  home: "EduMatch AI school placement with AI support",
  "how-it-works": "How EduMatch AI works",
  "our-approach": "Our approach to school placement",
};

/** What the closing call to action offers besides "Open the platform". The home page has no closing section. */
const CTA_SECONDARY: Record<Exclude<LandingPageId, "home">, { href: string; label: string }> = {
  "how-it-works": { href: "#our-approach", label: "Our approach" },
  "our-approach": { href: "#how-it-works", label: "See how it works" },
};

/**
 * Public site shell. Pages are switched by the URL hash (#home, #how-it-works, #our-approach), which keeps
 * deep links working without a router. Sections live in ./landing, copy in ./landing/content.ts.
 */
export const LandingPage: React.FC<LandingPageProps> = ({ onExplorePlatform, onSignIn }) => {
  const page = useHashPage();
  useDocumentTitle(PAGE_TITLES[page]);

  return (
    <div className={`edumatch-landing lp-page-${page}`}>
      <a
        className="lp-skip"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        Skip to content
      </a>
      <SiteHeader page={page} onSignIn={onSignIn} />

      <main id="main-content" tabIndex={-1}>
        {page === "home" && <HomePage onExplorePlatform={onExplorePlatform} />}
        {page === "how-it-works" && <HowItWorksPage />}
        {page === "our-approach" && <ApproachPage />}
        {page !== "home" && <CtaSection onExplorePlatform={onExplorePlatform} secondary={CTA_SECONDARY[page]} />}
      </main>

      <SiteFooter onExplorePlatform={onExplorePlatform} onSignIn={onSignIn} />
    </div>
  );
};
