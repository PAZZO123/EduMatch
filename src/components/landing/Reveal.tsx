import React, { useEffect, useRef, useState } from "react";

interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  /** Stagger position: each step adds 80ms (see `.lp-reveal` in landing.css). */
  delay?: number;
}

/**
 * Fades its children in and up once, the first time they scroll into view.
 * The animation itself is plain CSS, so it costs nothing after the first paint,
 * and it is switched off by `prefers-reduced-motion` in landing.css.
 */
export const Reveal: React.FC<RevealProps> = ({
  as: Tag = "div",
  delay = 0,
  className = "",
  style,
  children,
  ...rest
}) => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`lp-reveal${visible ? " is-visible" : ""} ${className}`.trim()}
      style={{ ...style, "--i": delay } as React.CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
};
