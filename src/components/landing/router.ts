import { useEffect, useSyncExternalStore } from "react";
import type { LandingPageId } from "./content";

/**
 * A small path router for the public site, built on the History API. Each page has a real address, so it can be
 * linked, refreshed and bookmarked. The server has to answer those addresses with index.html: Vite does this in
 * development and preview, and backend/app/main.py does it for the built app.
 */
export const PATHS: Record<LandingPageId, string> = {
  home: "/",
  "how-it-works": "/how-it-works",
  "our-approach": "/our-approach",
  dev: "/dev",
};

const PAGES = Object.keys(PATHS) as LandingPageId[];

/** Other addresses that should land on a page: the team page under its plain name. */
const ALIASES: Record<string, LandingPageId> = { "/team": "dev" };

/** Addresses from when the site used the URL hash, so old links and bookmarks still work. */
const OLD_HASHES: Record<string, LandingPageId> = {
  "#home": "home",
  "#how-it-works": "how-it-works",
  "#our-approach": "our-approach",
  "#principles": "our-approach",
};

const trim = (path: string) => path.replace(/\/+$/, "").toLowerCase() || "/";

const pageFor = (path: string): LandingPageId | undefined =>
  PAGES.find((page) => PATHS[page] === trim(path)) ?? ALIASES[trim(path)];

const readPage = (): LandingPageId =>
  OLD_HASHES[window.location.hash] ?? pageFor(window.location.pathname) ?? "home";

const CHANGE = "edumatch:navigate";

const subscribe = (onChange: () => void) => {
  const events = ["popstate", "hashchange", CHANGE];
  events.forEach((name) => window.addEventListener(name, onChange));
  return () => events.forEach((name) => window.removeEventListener(name, onChange));
};

/** Moves to a page without reloading the document. */
export function navigate(page: LandingPageId) {
  if (page !== readPage()) {
    window.history.pushState(null, "", PATHS[page]);
    window.dispatchEvent(new Event(CHANGE));
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

/** The page named by the address bar. Also tidies the address: old hash links, aliases and unknown paths. */
export function usePage(): LandingPageId {
  const page = useSyncExternalStore(subscribe, readPage);

  useEffect(() => {
    const { pathname, hash, search } = window.location;
    if (pathname !== PATHS[page] || hash in OLD_HASHES) {
      window.history.replaceState(null, "", PATHS[page] + search);
    }
  });

  return page;
}

/**
 * One click handler for the whole public site: ordinary clicks on links to our own pages change the page in
 * place. New tab clicks, downloads and links elsewhere are left to the browser.
 */
export function handleInternalLink(event: React.MouseEvent) {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = (event.target as Element).closest("a");
  if (!link || link.target || link.hasAttribute("download")) return;
  const href = link.getAttribute("href");
  if (!href?.startsWith("/")) return;
  const page = pageFor(href);
  if (!page) return;
  event.preventDefault();
  navigate(page);
}
