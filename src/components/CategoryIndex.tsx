'use client';

import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';
import { CATEGORIES, CategoryItem } from '@/data/catalog';
import { PhotoFrame } from '@/components/PhotoFrame';

export function CategoryIndex() {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [hoveredCat, setHoveredCat] = useState<CategoryItem>(CATEGORIES[0]);

  useGSAP(
    () => {
      const prev = previewRef.current;
      if (prev) {
        const xTo = gsap.quickTo(prev, 'x', { duration: 0.4, ease: 'power3.out' });
        const yTo = gsap.quickTo(prev, 'y', { duration: 0.4, ease: 'power3.out' });
        const rTo = gsap.quickTo(prev, 'rotation', { duration: 0.5, ease: 'power3.out' });
        let lastX = 0;

        const onMove = (e: MouseEvent) => {
          const x =
            e.clientX + 40 + 300 > window.innerWidth ? e.clientX - 340 : e.clientX + 40;
          xTo(x);
          yTo(e.clientY - 190);
          rTo(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.6));
          lastX = e.clientX;
        };

        window.addEventListener('mousemove', onMove);

        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          gsap.from('.index-row', {
            x: -40,
            opacity: 0,
            stagger: 0.06,
            duration: 0.6,
            ease: 'power4.out',
            scrollTrigger: { trigger: '#index-list', start: 'top 80%' },
          });
        });

        return () => {
          window.removeEventListener('mousemove', onMove);
        };
      }
      return undefined;
    },
    { scope: sectionRef },
  );

  const handleRowEnter = (category: CategoryItem) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    setHoveredCat(category);
    if (previewRef.current) {
      gsap.to(previewRef.current, { opacity: 1, scale: 1, duration: 0.2, ease: 'expo.out' });
    }
  };

  const handleRowLeave = () => {
    if (previewRef.current) {
      gsap.to(previewRef.current, { opacity: 0, scale: 0.9, duration: 0.15 });
    }
  };

  return (
    <section id="catalog" ref={sectionRef}>
      <div className="sec-head wrap">
        <div>
          <div className="eyebrow label">Shop by category</div>
          <h2 className="d-lg">
            The full
            <br />
            equipment list
          </h2>
        </div>
        <p className="lede">
          Everything a decoy or handler needs, organized the way you train — not buried in a
          mega-menu.
        </p>
      </div>

      <div id="index-list">
        {CATEGORIES.map((c) => (
          <a
            key={c.n}
            className="index-row"
            href={c.go}
            onMouseEnter={() => handleRowEnter(c)}
            onMouseLeave={handleRowLeave}
          >
            <span className="idx">{c.n}</span>
            <div>
              <div className="d-md">{c.t}</div>
              <div className="muted mono meta" style={{ marginTop: '.4rem' }}>
                {c.s}
              </div>
            </div>
            <span className="mono meta" style={{ fontWeight: 700 }}>
              {c.p}
            </span>
            <span className="arrow">→</span>
            <div className="thumb">
              <PhotoFrame file={c.img} shot={c.shot} contain />
            </div>
          </a>
        ))}
      </div>

      <div id="cursor-preview" ref={previewRef} aria-hidden="true">
        <PhotoFrame
          id="preview-ph"
          file={hoveredCat.img}
          shot={hoveredCat.shot}
          alt=""
          contain
        />
      </div>
    </section>
  );
}
