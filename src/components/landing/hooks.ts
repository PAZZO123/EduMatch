import { useEffect, useState } from "react";

/**
 * Sets the tab title, description and sharing tags for the page on screen, plus its canonical address. The
 * values from index.html come back when the public site is left (sign in, workspace).
 */
export function usePageMetadata(title: string, description: string, path: string) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const url = window.location.origin + path;
    const restore = (
      [
        ['meta[name="description"]', "meta", { name: "description" }, "content", description],
        ['meta[property="og:title"]', "meta", { property: "og:title" }, "content", title],
        ['meta[property="og:description"]', "meta", { property: "og:description" }, "content", description],
        ['meta[property="og:url"]', "meta", { property: "og:url" }, "content", url],
        ['link[rel="canonical"]', "link", { rel: "canonical" }, "href", url],
      ] as const
    ).map(([selector, tag, identity, attribute, value]) => {
      let element = document.head.querySelector(selector);
      const created = !element;
      if (!element) {
        element = document.createElement(tag);
        Object.entries(identity).forEach(([name, text]) => element!.setAttribute(name, text));
        document.head.appendChild(element);
      }
      const previous = element.getAttribute(attribute);
      element.setAttribute(attribute, value);
      return () => (created ? element!.remove() : element!.setAttribute(attribute, previous ?? ""));
    });

    return () => {
      document.title = previousTitle;
      restore.forEach((undo) => undo());
    };
  }, [title, description, path]);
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
