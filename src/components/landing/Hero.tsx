import React, { useEffect, useRef } from "react";
import { Kicker, LandingButton } from "./ui";

const HERO_VIDEO = "/media/building-character-inspiring-success.mp4";

/** Hands a stagger index to the CSS entrance animation. */
const rise = (index: number) => ({ "--i": index }) as React.CSSProperties;

interface HeroProps {
  onExplorePlatform: () => void;
}

/**
 * Full bleed video hero. The video is muted, looping and inline with no controls and no poster, so it plays by
 * itself on every modern browser. Its lower edge climbs in steps: the pathway a student takes.
 */
export const Hero: React.FC<HeroProps> = ({ onExplorePlatform }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React renders `muted` as a property, not an attribute, and some browsers only honour autoplay for videos
    // whose attribute is set. Set both, then start playback explicitly.
    video.muted = true;
    video.defaultMuted = true;
    const start = () => void video.play().catch(() => undefined);
    start();
    // Power saving modes can block the first attempt. Retry once on the first interaction.
    const retry = () => {
      if (video.paused) start();
    };
    const events = ["pointerdown", "touchstart", "keydown", "scroll"] as const;
    events.forEach((name) => window.addEventListener(name, retry, { once: true, passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, retry));
  }, []);

  return (
    <section className="lp-hero lp-on-dark" aria-labelledby="hero-title">
      <video
        ref={videoRef}
        className="lp-hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>
      <div className="lp-hero-overlay" aria-hidden="true" />

      <div className="lp-container lp-hero-inner">
        <Kicker className="lp-rise">AI assisted. Human approved.</Kicker>
        <h1 id="hero-title" className="lp-rise" style={rise(1)}>
          Better student placement. <em>Brighter futures.</em>
        </h1>
        <p className="lp-hero-lead lp-rise" style={rise(2)}>
          EduMatch AI helps placement teams match O’Level students with suitable schools, using results, choices,
          school capacity and clear rules. Every decision stays with a person.
        </p>
        <div className="lp-hero-actions lp-rise" style={rise(3)}>
          <LandingButton variant="light" arrow onClick={onExplorePlatform}>
            Explore the platform
          </LandingButton>
          <LandingButton variant="outline-light" href="#how-it-works">
            See how it works
          </LandingButton>
        </div>
        <p className="lp-hero-note lp-rise" style={rise(4)}>
          Demonstration build. Synthetic data and demo policy.
        </p>
      </div>
      <span className="lp-hero-stairs" aria-hidden="true" />
    </section>
  );
};
