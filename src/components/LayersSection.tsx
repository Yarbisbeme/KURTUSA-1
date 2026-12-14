'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';
import { PROTECTION_LAYERS } from '@/data/catalog';

export function LayersSection() {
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

          const sheets = gsap.utils.toArray<HTMLElement>('.cut .sheet');
          const items = gsap.utils.toArray<HTMLElement>('#layer-list li');
          if (sheets.length < 3) return;

          gsap.set(sheets[0], { yPercent: -120 });
          gsap.set(sheets[2], { yPercent: 120 });

          const lt = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: desktop ? '+=160%' : '+=90%',
              scrub: 0.6,
              pin: true,
              onUpdate: (s) => {
                const k = Math.min(2, Math.floor(s.progress * 3.2));
                items.forEach((li, i) => li.classList.toggle('on', i <= k));
              },
            },
          });

          lt.from(sheets, {
            opacity: 0,
            x: (i: number) => [-80, 80, -80][i],
            stagger: 0.15,
            duration: 0.6,
            ease: 'power3.out',
          })
            .fromTo('#tooth', { yPercent: -40 }, { yPercent: 62, duration: 1, ease: 'power2.in' })
            .to(
              sheets,
              {
                yPercent: (i: number) => [-104, 0, 104][i],
                scaleY: (i: number) => [0.92, 0.72, 0.95][i],
                duration: 0.35,
                ease: 'power4.out',
              },
              '-=.12',
            )
            .to(sheets[1], { backgroundColor: '#E0531F', duration: 0.2 }, '<')
            .to('#tooth', { yPercent: 30, duration: 0.5, ease: 'expo.out' })
            .to(sheets, { scaleY: 1, duration: 0.5, ease: 'elastic.out(1,.5)' }, '<')
            .to(sheets[1], { backgroundColor: '#5B5A45', duration: 0.4 }, '<');
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section className="layers is-dark" id="layers" ref={sectionRef}>
      <div className="layers-inner wrap">
        <div className="cut" id="cut">
          <div className="tooth" id="tooth" aria-hidden="true">
            <svg viewBox="0 0 64 120">
              <path d="M8 0 H56 V60 L32 120 L8 60 Z" fill="#ECE9E2" />
              <path
                d="M8 0 H56 V60 L32 120 L8 60 Z"
                fill="none"
                stroke="#E0531F"
                strokeWidth="2"
              />
            </svg>
          </div>
          {PROTECTION_LAYERS.map((layer, idx) => (
            <div key={layer.index} className={`sheet ${layer.sheetClass}`} data-l={idx}>
              <span>{layer.sheetLabel}</span>
            </div>
          ))}
        </div>

        <div>
          <div className="eyebrow label">Anatomy of a bite suit</div>
          <h2 className="d-lg" style={{ marginBottom: '2rem' }}>
            Every bite
            <br />
            meets three
            <br />
            walls.
          </h2>
          <ol className="layer-list" id="layer-list">
            {PROTECTION_LAYERS.map((layer, idx) => (
              <li key={layer.index} data-l={idx}>
                <b>{layer.index}</b>
                <div>
                  <h3 className="d-sm">{layer.title}</h3>
                  <p className="muted">{layer.description}</p>
                  <span className="todo">{layer.todo}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
