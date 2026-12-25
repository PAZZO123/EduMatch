import React, { useEffect, useRef } from 'react';
import './animated-backdrop.css';

/**
 * Animated glassmorphism backdrop shared by every dashboard view.
 * Drifting blurred orbs plus two cursor-following glows and gentle parallax,
 * adapted from the Stitch aurora backdrop. Uses flat blurred shapes only (no gradients).
 */
export const AnimatedBackdrop: React.FC = () => {
  const glowPrimary = useRef<HTMLDivElement>(null);
  const glowWarm = useRef<HTMLDivElement>(null);
  const parallaxRoot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const parallaxEls = parallaxRoot.current
      ? Array.from(parallaxRoot.current.querySelectorAll<HTMLElement>('[data-parallax]'))
      : [];
    let targetX = window.innerWidth * 0.55;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let warmX = targetX;
    let warmY = targetY;
    let frame = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const animate = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      warmX += (targetX - warmX) * 0.06;
      warmY += (targetY - warmY) * 0.06;

      if (glowPrimary.current) {
        glowPrimary.current.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      }
      if (glowWarm.current) {
        glowWarm.current.style.transform = `translate3d(${(warmX + 48).toFixed(1)}px, ${(warmY - 36).toFixed(1)}px, 0)`;
      }

      const offsetX = currentX - window.innerWidth * 0.5;
      const offsetY = currentY - window.innerHeight * 0.5;
      parallaxEls.forEach((el) => {
        const factor = parseFloat(el.getAttribute('data-parallax') || '0') || 0;
        el.style.transform = `translate3d(${(offsetX * factor).toFixed(1)}px, ${(offsetY * factor).toFixed(1)}px, 0)`;
      });

      frame = window.requestAnimationFrame(animate);
    };
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#F7FAF8]/70">
      <div ref={parallaxRoot} className="absolute inset-0 overflow-hidden">
        {/* Cursor-following glows */}
        <div
          ref={glowPrimary}
          className="absolute top-0 left-0 w-96 h-96 -ml-48 -mt-48 rounded-full bg-[#0F766E]/25 blur-3xl opacity-85"
          style={{ willChange: 'transform' }}
        />
        <div
          ref={glowWarm}
          className="absolute top-0 left-0 w-72 h-72 -ml-36 -mt-36 rounded-full bg-[#9C573A]/15 blur-3xl opacity-80"
          style={{ willChange: 'transform' }}
        />

        {/* Drifting aurora orbs with gentle pointer parallax */}
        <div data-parallax="0.03" className="absolute -top-28 -left-20">
          <div className="edumatch-orb-1 w-96 h-96 rounded-full bg-[#0F766E]/20 blur-3xl" />
        </div>
        <div data-parallax="-0.04" className="absolute top-12 right-10">
          <div className="edumatch-orb-2 w-96 h-96 rounded-full bg-[#87CEEB]/45 blur-3xl" />
        </div>
        <div data-parallax="0.05" className="absolute -bottom-24 left-1/3">
          <div className="edumatch-orb-3 w-96 h-96 rounded-full bg-[#3273C2]/15 blur-3xl" />
        </div>
        <div data-parallax="-0.025" className="absolute top-1/2 left-12">
          <div className="edumatch-orb-4 w-80 h-80 rounded-full bg-[#80D5CB]/28 blur-3xl" />
        </div>
        <div data-parallax="0.035" className="absolute bottom-10 right-1/4">
          <div className="edumatch-orb-2 w-72 h-72 rounded-full bg-[#D9E5E2]/65 blur-3xl" />
        </div>
      </div>
    </div>
  );
};
