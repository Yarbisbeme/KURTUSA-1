'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';

export function TrustPillars() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.pillars .big', {
          y: 60,
          opacity: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section className="pillars" ref={sectionRef}>
      <div>
        <div className="big">2003</div>
        <p className="muted">
          Manufacturing K9 equipment and selling Demanet bite suits for over two decades.
        </p>
      </div>
      <div>
        <div className="big">
          Hand
          <br />
          made
        </div>
        <p className="muted">
          Cut and sewn in San Antonio, Texas with hand-selected materials.
        </p>
      </div>
      <div>
        <div className="big">
          Vet
          <br />
          owned
        </div>
        <p className="muted">
          A veteran-owned business building gear for people who work dogs for real.
        </p>
      </div>
      <div>
        <div className="big">
          K9
          <br />
          units
        </div>
        <p className="muted">
          Custom designs bought by U.S. Special Operations units and police organizations
          abroad. Several designs patent-pending.
        </p>
      </div>
    </section>
  );
}
