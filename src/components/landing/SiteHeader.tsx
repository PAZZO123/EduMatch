import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logoMark from "../../assets/logo.svg";
import logoMarkLight from "../../assets/logo-light.svg";
import { NAV_ITEMS, type LandingPageId } from "./content";
import { useScrolled } from "./hooks";
import { PATHS } from "./router";
import { LandingButton } from "./ui";

interface SiteHeaderProps {
  page: LandingPageId;
  /** Changes the header button from "Get started" to a way back into the workspace. */
  isSignedIn: boolean;
  onSignIn: () => void;
}

/**
 * Fixed, transparent header. Text is light over the home hero and dark everywhere else. Once the page scrolls it
 * gains a see through frosted backing, so content passing underneath never collides with the links.
 */
export const SiteHeader: React.FC<SiteHeaderProps> = ({ page, isSignedIn, onSignIn }) => {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const solid = page !== "home" || scrolled || menuOpen;

  // A new page, or Escape, closes the mobile menu.
  useEffect(() => setMenuOpen(false), [page]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`lp-header${solid ? " is-solid" : ""}${scrolled ? " is-frosted" : ""}${menuOpen ? " is-open" : ""}`}
    >
      <div className="lp-container lp-header-inner">
        <a href={PATHS.home} className="lp-brand" aria-label="EduMatch AI home">
          <span className="lp-brand-mark">
            <img src={solid ? logoMark : logoMarkLight} alt="" width={36} height={36} />
          </span>
          <span className="lp-brand-name">
            EduMatch<span> AI</span>
          </span>
        </a>

        <nav className="lp-nav" aria-label="Main navigation">
          {NAV_ITEMS.map(({ id, label }) => (
            <a key={id} href={PATHS[id]} aria-current={page === id ? "page" : undefined}>
              {label}
            </a>
          ))}
        </nav>

        <div className="lp-header-actions">
          <LandingButton
            size="sm"
            variant={solid ? "primary" : "outline-light"}
            onClick={onSignIn}
          >
            {isSignedIn ? "Dashboard" : "Get started"}
          </LandingButton>
          <button
            type="button"
            className="lp-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="lp-mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="lp-mobile-nav" className="lp-mobile-nav" aria-label="Mobile navigation">
          <div className="lp-container">
            {NAV_ITEMS.map(({ id, label }) => (
              <a
                key={id}
                href={PATHS[id]}
                aria-current={page === id ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
