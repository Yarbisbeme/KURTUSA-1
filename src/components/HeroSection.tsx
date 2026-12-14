'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';
import { PhotoFrame } from '@/components/PhotoFrame';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          desktop: '(min-width: 1024px)',
        },
        (ctx) => {
          const { motion, desktop } = ctx.conditions ?? {};
          if (!motion) return;

          // 1. Hero — "impact" entrance: plates slam in, stack shudders once
          const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
          tl.from('.hero h1 .ln>span', { yPercent: 110, duration: 0.8, stagger: 0.09 })
            .fromTo(
              '.plate-3',
              { x: 80, y: 80, opacity: 0 },
              { x: 24, y: 24, opacity: 1, duration: 0.5 },
              0.15,
            )
            .fromTo(
              '.plate-2',
              { x: 50, y: 50, opacity: 0 },
              { x: 12, y: 12, opacity: 1, duration: 0.5 },
              0.25,
            )
            .from('.plate-1', { y: -70, opacity: 0, duration: 0.42, ease: 'power4.in' }, 0.35)
            .to('#stack', {
              keyframes: { x: [0, -7, 6, -3, 2, 0], y: [0, 4, -2, 1, 0, 0] },
              duration: 0.32,
              ease: 'none',
            })
            .from('.hero-ctas .btn, .proof div', { y: 20, opacity: 0, stagger: 0.05, duration: 0.5 }, '-=.3');

          // 2. Hero — scroll separates the protection layers (desktop)
          if (desktop) {
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: 'top top',
                  end: 'bottom top',
                  scrub: 0.5,
                },
              })
              .to('.plate-2', { x: 34, y: 34, ease: 'none' }, 0)
              .to('.plate-3', { x: 68, y: 68, ease: 'none' }, 0)
              .to('.plate-1', { x: -16, y: -16, ease: 'none' }, 0)
              .to('.layer-tag', { opacity: 1, stagger: 0.08, ease: 'none' }, 0.1);
          }
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section className="hero" ref={sectionRef}>
      <div className="hero-copy">
        <div>
          <div className="eyebrow label">Demanet bite suits &amp; K9 training gear</div>
          <h1 className="d-xl">
            <span className="ln">
              <span>Built to</span>
            </span>
            <span className="ln">
              <span>take the</span>
            </span>
            <span className="ln">
              <span className="hit">bite.</span>
            </span>
          </h1>
          <p className="lede" style={{ marginTop: '1.6rem' }}>
            Protection gear cut and stitched by hand in San Antonio for decoys, trainers and
            working K9 units — from a puppy&apos;s first tug to a full PSA suit.
          </p>
        </div>
        <div>
          <div className="hero-ctas">
            <a className="btn btn-signal" href="#lineup">
              Shop bite suits →
            </a>
            <a className="btn" href="#catalog">
              Shop training gear
            </a>
          </div>
          <div className="proof" style={{ marginTop: '2.2rem' }}>
            <div>
              <b>2003</b>
              <small>Making gear &amp; selling Demanet suits</small>
            </div>
            <div>
              <b>USA</b>
              <small>Handmade, hand-selected materials</small>
            </div>
            <div>
              <b>VET</b>
              <small>Veteran-owned business</small>
            </div>
            <div>
              <b>K9</b>
              <small>Bought by military &amp; police units</small>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-stage">
        <div className="stage-meta top mono">
          <span>FIG.01 — PSA DEMANET SUIT</span>
          <span className="signal">$1,695</span>
        </div>
        <div className="stack" id="stack">
          <div className="plate plate-3" />
          <div className="plate plate-2" />
          <div className="plate plate-1 bracket">
            <i />
            <i />
            <i />
            <i />
            <PhotoFrame
              file="psa-demanet-suit-1.webp"
              shot="SHOT: PSA suit, full body, front, clean bone backdrop"
              alt="PSA Demanet bite suit"
              contain
              priority
            />
          </div>
          <span className="layer-tag mono" data-t="1" style={{ right: '-8%', top: '12%' }}>
            01 · OUTER SHELL
          </span>
          <span className="layer-tag mono" data-t="2" style={{ left: '-10%', top: '48%' }}>
            02 · IMPACT PADDING
          </span>
          <span className="layer-tag mono" data-t="3" style={{ right: '-6%', bottom: '10%' }}>
            03 · LINER
          </span>
        </div>
        <div className="stage-meta mono">
          <span>SCROLL ↓ TO SEPARATE LAYERS</span>
          <span>SAN ANTONIO TX 78233</span>
        </div>
      </div>
    </section>
  );
}
