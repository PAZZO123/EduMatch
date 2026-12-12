import React from "react";
import { ArrowRight } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "light" | "outline-light";

interface LandingButtonProps {
  variant?: ButtonVariant;
  size?: "md" | "sm";
  /** Adds an arrow in its own cell at the end of the button. */
  arrow?: boolean;
  /** Renders a link when given, otherwise a button. */
  href?: string;
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
}

/** The only button on the public site: square shouldered, four variants, optional arrow cell. */
export const LandingButton: React.FC<LandingButtonProps> = ({
  variant = "primary",
  size = "md",
  arrow = false,
  href,
  onClick,
  className = "",
  children,
}) => {
  const classes = `lp-btn lp-btn--${variant} lp-btn--${size}${arrow ? " has-arrow" : ""} ${className}`.trim();
  const content = (
    <>
      <span className="lp-btn-label">{children}</span>
      {arrow && (
        <span className="lp-btn-cell" aria-hidden="true">
          <ArrowRight size={17} />
        </span>
      )}
    </>
  );
  return href ? (
    <a className={classes} href={href} onClick={onClick}>
      {content}
    </a>
  ) : (
    <button type="button" className={classes} onClick={onClick}>
      {content}
    </button>
  );
};

/** Small label that says what a block is (for example "Example", "Demo data"). Use only when it is true. */
export const Kicker: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = "",
}) => <span className={`lp-kicker ${className}`.trim()}>{children}</span>;

/** A text link with a nudging arrow. */
export const ArrowLink: React.FC<{ href: string; children: React.ReactNode }> = ({
  href,
  children,
}) => (
  <a className="lp-link" href={href}>
    {children}
    <ArrowRight size={16} aria-hidden="true" />
  </a>
);

/** Page title block for the inner pages. */
export const PageIntro: React.FC<{
  kicker: string;
  title: React.ReactNode;
  children: React.ReactNode;
}> = ({ kicker, title, children }) => (
  <section className="lp-page-intro">
    <div className="lp-container lp-page-intro-grid">
      <div>
        <Kicker className="lp-rise">{kicker}</Kicker>
        <h1 className="lp-rise" style={{ "--i": 1 } as React.CSSProperties}>
          {title}
        </h1>
      </div>
      <p className="lp-rise" style={{ "--i": 2 } as React.CSSProperties}>
        {children}
      </p>
    </div>
  </section>
);
