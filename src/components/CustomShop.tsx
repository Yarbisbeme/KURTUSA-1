'use client';

import React, { useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { SWATCHES, Swatch } from '@/data/catalog';
import { PhotoFrame } from '@/components/PhotoFrame';

export function CustomShop() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tintRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);

  const handleSelectSwatch = (swatch: Swatch, idx: number) => {
    setSelectedIndex(idx);
    if (!wipeRef.current || !tintRef.current) return;

    gsap
      .timeline()
      .fromTo(
        wipeRef.current,
        { clipPath: 'polygon(0 0,0 0,-20% 100%,-20% 100%)' },
        {
          clipPath: 'polygon(0 0,120% 0,100% 100%,0 100%)',
          duration: 0.22,
          ease: 'power4.in',
          onComplete: () => {
            if (tintRef.current) {
              gsap.set(tintRef.current, {
                backgroundColor: swatch.c,
                opacity: swatch.tint,
              });
            }
          },
        },
      )
      .to(wipeRef.current, {
        clipPath: 'polygon(120% 0,120% 0,100% 100%,100% 100%)',
        duration: 0.3,
        ease: 'expo.out',
      });
  };

  return (
    <section
      id="custom"
      className="is-dark custom"
      style={{ borderTop: '1px solid rgba(236,233,226,.16)' }}
    >
      <div className="custom-copy">
        <div className="eyebrow label">Custom shop</div>
        <h2 className="d-lg">
          Your colors.
          <br />
          Your unit.
          <br />
          <span className="signal">Our stitching.</span>
        </h2>
        <ol className="steps">
          <li>
            <div>
              <b>Tell us the job</b>
              <p className="muted">Discipline, dog level, decoy measurements.</p>
            </div>
          </li>
          <li>
            <div>
              <b>Pick panels &amp; colors</b>
              <p className="muted">Shell colors, patches, unit or club labels.</p>
            </div>
          </li>
          <li>
            <div>
              <b>We cut and sew it</b>
              <p className="muted">Built by hand in San Antonio and shipped to you.</p>
            </div>
          </li>
        </ol>
        <a className="btn btn-signal" href="#contact">
          Start a custom build →
        </a>
      </div>

      <PhotoFrame
        id="custom-visual"
        file="demanet-kimono-suit-1.webp"
        shot="SHOT: custom two-tone suit, studio, front"
        alt="Custom Demanet suit"
        contain
        className="custom-visual stitch"
      >
        <div id="tint" ref={tintRef} />
        <div id="wipe" ref={wipeRef} />
        <div className="swatches" id="swatches" role="group" aria-label="Preview shell color (demo)">
          {SWATCHES.map((s, i) => (
            <button
              key={s.n}
              className="sw"
              style={{ background: s.c }}
              aria-label={s.n}
              aria-pressed={selectedIndex === i}
              onClick={() => handleSelectSwatch(s, i)}
            />
          ))}
        </div>
      </PhotoFrame>
    </section>
  );
}
