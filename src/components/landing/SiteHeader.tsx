import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logoMark from "../../assets/logo-192.png";
import { NAV_ITEMS, type LandingPageId } from "./content";
import { useScrolled } from "./hooks";
import { LandingButton } from "./ui";

interface SiteHeaderProps {
  page: LandingPageId;
  onSignIn: () => void;
}

/**
 * Fixed header. It floats transparently over the home hero and turns solid white once the
 * page scrolls, the mobile menu is open, or an inner page (which has no hero) is showing.
 */
export const SiteHeader: React.FC<SiteHeaderProps> = ({ page, onSignIn }) => {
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
    <header className={`lp-header${solid ? " is-solid" : ""}`}>
      <div className="lp-container lp-header-inner">
        <a href="#home" className="lp-brand" aria-label="EduMatch AI home">
          <span className="lp-brand-mark">
            <img src={logoMark} alt="" width={36} height={36} />
          </span>
          <span className="lp-brand-name">
            EduMatch<span> AI</span>
          </span>
        </a>

        <nav className="lp-nav" aria-label="Main navigation">
          {NAV_ITEMS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={page === id ? "page" : undefined}>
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
            Sign in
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
                href={`#${id}`}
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
