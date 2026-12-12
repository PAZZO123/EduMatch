import React from "react";
import logoMark from "../../assets/logo-192.png";
import { NAV_ITEMS } from "./content";
import { LandingButton } from "./ui";

interface SiteFooterProps {
  onExplorePlatform: () => void;
  onSignIn: () => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onExplorePlatform, onSignIn }) => (
  <footer className="lp-footer">
    <div className="lp-container">
      <div className="lp-footer-main">
        <div className="lp-footer-about">
          <a href="#home" className="lp-brand" aria-label="EduMatch AI home">
            <span className="lp-brand-mark">
              <img src={logoMark} alt="" width={36} height={36} loading="lazy" />
            </span>
            <span className="lp-brand-name">
              EduMatch<span> AI</span>
            </span>
          </a>
          <p>Connecting student potential with school opportunity. A clearer way to manage O’Level placement.</p>
        </div>

        <nav className="lp-footer-links" aria-label="Footer explore">
          <h2>Explore</h2>
          {NAV_ITEMS.map(({ id, label }) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>

        <nav className="lp-footer-links" aria-label="Footer platform">
          <h2>Platform</h2>
          <button type="button" onClick={onExplorePlatform}>
            Placement workspace
          </button>
          <button type="button" onClick={onSignIn}>
            Account sign in
          </button>
          <p>For authorized school placement teams.</p>
        </nav>

        <div className="lp-footer-access">
          <h2>Ready to get started?</h2>
          <p>Sign in to manage your placement workflow.</p>
          <LandingButton size="sm" onClick={onSignIn}>
            Sign in to EduMatch
          </LandingButton>
        </div>
      </div>

      <div className="lp-footer-bottom">
        <span>© {new Date().getFullYear()} EduMatch AI. All rights reserved.</span>
        <span>O’Level school placement. AI assisted. Human approved.</span>
      </div>
    </div>
  </footer>
);
