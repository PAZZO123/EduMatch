import React from "react";
import { ArrowRight } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "light" | "outline-light";

interface LandingButtonProps {
  variant?: ButtonVariant;
  size?: "md" | "sm";
  /** Adds an arrow chip at the end of the button. */
  arrow?: boolean;
  /** Renders a link when given, otherwise a button. */
  href?: string;
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
}

/** The only button on the public site: a full pill, four variants, optional arrow chip. */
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
          <ArrowRight size={16} />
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

/** Page title block for the inner pages: the heading is the starting point, followed by one short paragraph. */
export const PageIntro: React.FC<{
  title: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, children }) => (
  <section className="lp-page-intro">
    <div className="lp-container lp-page-intro-grid">
      <h1 className="lp-rise">{title}</h1>
      <p className="lp-rise" style={{ "--i": 1 } as React.CSSProperties}>
        {children}
      </p>
    </div>
  </section>
);
