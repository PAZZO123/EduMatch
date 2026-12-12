import React, { useEffect, useRef } from "react";
import { ApproachPage } from "./landing/ApproachPage";
import { CtaSection } from "./landing/CtaSection";
import { HomePage } from "./landing/HomePage";
import { HowItWorksPage } from "./landing/HowItWorksPage";
import { SiteFooter } from "./landing/SiteFooter";
import { SiteHeader } from "./landing/SiteHeader";
import { TeamPage } from "./landing/TeamPage";
import { usePageMetadata } from "./landing/hooks";
import { handleInternalLink, PATHS, usePage } from "./landing/router";
import type { LandingPageId } from "./landing/content";
import "./landing/landing.css";

interface LandingPageProps {
  onExplorePlatform: () => void;
  onSignIn: () => void;
  isSignedIn: boolean;
}

const PAGE_META: Record<LandingPageId, { title: string; description: string }> = {
  home: {
    title: "EduMatch AI school placement with AI support",
    description:
      "EduMatch AI helps placement teams match O’Level students with suitable schools using results, preferences, school capacity and clear rules. AI assisted and human approved.",
  },
  "how-it-works": {
    title: "How EduMatch AI works",
    description:
      "From file to final decision in four steps: check the data, apply the placement rules, let AI suggest alternatives, and have a person approve.",
  },
  "our-approach": {
    title: "Our approach to school placement",
    description:
      "Rules decide, AI supports and people approve. How EduMatch AI keeps school placement consistent and accountable.",
  },
  dev: {
    title: "The team behind EduMatch AI",
    description: "Meet the people behind EduMatch AI and the part of the work each of them leads.",
  },
};

/** What the closing call to action offers besides "Open the platform". Pages left out here have no closing section. */
const CTA_SECONDARY: Partial<Record<LandingPageId, { href: string; label: string }>> = {
  "how-it-works": { href: PATHS["our-approach"], label: "Our approach" },
  "our-approach": { href: PATHS["how-it-works"], label: "See how it works" },
};

/**
 * Public site shell. Each page has its own path (see ./landing/router.ts). Sections live in ./landing, copy in
 * ./landing/content.ts.
 */
export const LandingPage: React.FC<LandingPageProps> = ({ onExplorePlatform, onSignIn, isSignedIn }) => {
  const page = usePage();
  usePageMetadata(PAGE_META[page].title, PAGE_META[page].description, PATHS[page]);
  const secondary = CTA_SECONDARY[page];

  // After moving between pages, put keyboard and screen reader users at the start of the new content.
  const mainRef = useRef<HTMLElement>(null);
  const shownPage = useRef(page);
  useEffect(() => {
    if (shownPage.current === page) return;
    shownPage.current = page;
    window.scrollTo({ top: 0, behavior: "instant" });
    mainRef.current?.focus({ preventScroll: true });
  }, [page]);

  return (
    <div className={`edumatch-landing lp-page-${page}`} onClick={handleInternalLink}>
      <a
        className="lp-skip"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to content
      </a>
      <SiteHeader page={page} isSignedIn={isSignedIn} onSignIn={onSignIn} />

      <main ref={mainRef} id="main-content" tabIndex={-1}>
        <div key={page} className="lp-page-enter">
          {page === "home" && <HomePage onExplorePlatform={onExplorePlatform} />}
          {page === "how-it-works" && <HowItWorksPage />}
          {page === "our-approach" && <ApproachPage />}
          {page === "dev" && <TeamPage />}
          {secondary && <CtaSection onExplorePlatform={onExplorePlatform} secondary={secondary} />}
        </div>
      </main>

      <SiteFooter onExplorePlatform={onExplorePlatform} onSignIn={onSignIn} />
    </div>
  );
};
