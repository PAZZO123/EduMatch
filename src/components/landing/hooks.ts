import { useEffect, useState } from "react";
import type { LandingPageId } from "./content";

const readPage = (): LandingPageId => {
  const hash = window.location.hash;
  if (hash === "#how-it-works") return "how-it-works";
  if (hash === "#our-approach" || hash === "#principles") return "our-approach";
  return "home";
};

/** The public site is a single view switched by the URL hash, so deep links keep working. */
export function useHashPage(): LandingPageId {
  const [page, setPage] = useState<LandingPageId>(readPage);
  useEffect(() => {
    const sync = () => {
      setPage(readPage());
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return page;
}

/** Sets the tab title while the public site is mounted, and restores the previous one afterwards. */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}

/** True when the visitor asks the system for less motion. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/** True once the page has scrolled past `offset` px. Only re-renders when the answer changes. */
export function useScrolled(offset = 24): boolean {
  const [scrolled, setScrolled] = useState(() => window.scrollY > offset);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return scrolled;
}
