'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { MODELS } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { PhotoFrame } from '@/components/PhotoFrame';

export function SuitLineup() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLElement>(null);
  const { addToCart, openCart, showToast } = useStore();

  useGSAP(
    () => {
      const vis = visualRef.current;
      if (!vis) return;
      const frames = vis.querySelectorAll<HTMLElement>('.ph');
      if (!frames.length) return;

      let current = 0;

      function show(i: number) {
        if (i === current || !frames[i] || !frames[current]) return;
        const dir = i > current ? 1 : -1;
        const incoming = frames[i];
        const outgoing = frames[current];

        gsap.killTweensOf([incoming, outgoing]);
        gsap.set(incoming, { zIndex: 2 });
        gsap.set(outgoing, { zIndex: 1 });
        gsap.fromTo(
          incoming,
          { clipPath: dir > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0% 0 0% 0)', duration: 0.55, ease: 'expo.out' },
        );

        const incomingImg = incoming.querySelector('img');
        if (incomingImg) {
          gsap.fromTo(incomingImg, { scale: 1.08 }, { scale: 1, duration: 0.8, ease: 'expo.out' });
        }

        current = i;
        if (counterRef.current) {
          counterRef.current.textContent = String(i + 1).padStart(2, '0');
        }
      }

      gsap.utils.toArray<HTMLElement>('.model', sectionRef.current).forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (s) => {
            if (s.isActive) show(i);
          },
        });
      });
    },
    { scope: sectionRef },
  );

  const handleModelAction = (i: number) => {
    const m = MODELS[i];
    if (!m.price.startsWith('$')) {
      showToast('DEMO: OPENS PRODUCT PAGE FOR OPTIONS');
      return;
    }
    const parsedPrice = parseInt(m.price.replace(/[^0-9]/g, '').slice(0, 4), 10);
    addToCart({
      id: `suit-${i}`,
      name: m.name,
      price: Number.isNaN(parsedPrice) ? 1695 : parsedPrice,
      img: m.img,
    });
    openCart();
  };

  return (
    <section id="lineup" ref={sectionRef}>
      <div className="sec-head wrap">
        <div>
          <div className="eyebrow label">Demanet bite suits</div>
          <h2 className="d-lg">
            Pick your
            <br />
            level of armor
          </h2>
        </div>
        <p className="lede">
          Each suit is built to order. Scroll the lineup — the photo follows you.
        </p>
      </div>

      <div className="lineup">
        <div className="lineup-visual" id="lineup-visual" ref={visualRef}>
          <div className="counter mono">
            SUIT <b id="lineup-n" ref={counterRef}>01</b> /{' '}
            {String(MODELS.length).padStart(2, '0')}
          </div>
          {MODELS.map((m, i) => (
            <PhotoFrame
              key={m.name}
              file={m.img}
              shot={`SHOT: ${m.name}`}
              contain
              className={i === 0 ? 'active' : ''}
            />
          ))}
        </div>

        <div id="lineup-models">
          {MODELS.map((m, i) => (
            <article key={m.name} className="model" data-i={i}>
              <div className="m-ph">
                <PhotoFrame file={m.img} shot={`SHOT: ${m.name}`} contain />
              </div>
              <span className="mono signal">
                0{i + 1} / 0{MODELS.length}
              </span>
              <h3 className="d-lg">{m.name}</h3>
              <div className="price">{m.price}</div>
              <dl>
                <dt>Best for</dt>
                <dd>{m.best}</dd>
                <dt>Build</dt>
                <dd>{m.build}</dd>
                <dt>Sizing</dt>
                <dd>Standard sizes or made to your measurements</dd>
              </dl>
              <div style={{ display: 'flex', gap: '.8rem', flexWrap: 'wrap' }}>
                <button
                  className="btn btn-signal add-model"
                  onClick={() => handleModelAction(i)}
                >
                  {m.price.startsWith('$') ? 'Add to cart' : 'Choose options'} →
                </button>
                <a className="btn" href="#custom">
                  Customize
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
