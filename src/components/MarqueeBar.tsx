'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { MARQUEE_WORDS } from '@/data/catalog';

export function MarqueeBar() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = document.getElementById('marquee');
      if (!track) return;

      const mq = gsap.to(track, { xPercent: -50, repeat: -1, duration: 28, ease: 'none' });
      const skew = gsap.quickTo(track, 'skewX', { duration: 0.3, ease: 'power3.out' });

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (s) => {
          const v = s.getVelocity();
          const dir = v < 0 ? -1 : 1;
          const ts = gsap.utils.clamp(1, 6, 1 + Math.abs(v) / 400) * dir;
          gsap.to(mq, {
            timeScale: ts,
            duration: 0.2,
            overwrite: true,
            onComplete: () => {
              gsap.to(mq, { timeScale: dir, duration: 1.2, ease: 'power2.out' });
            },
          });
          skew(gsap.utils.clamp(-10, 10, v / 250));
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <div className="marquee" ref={containerRef} aria-hidden="true">
      <div className="marquee-track" id="marquee">
        {MARQUEE_WORDS.map((word) => (
          <span key={`a-${word}`}>{word}</span>
        ))}
        {MARQUEE_WORDS.map((word) => (
          <span key={`b-${word}`}>{word}</span>
        ))}
      </div>
    </div>
  );
}
