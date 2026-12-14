'use client';

import { useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

export function ScrollCoordinator() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('.sec-head h2').forEach((h) => {
        gsap.from(h, {
          clipPath: 'inset(0 0 100% 0)',
          y: 40,
          duration: 0.7,
          ease: 'expo.out',
          scrollTrigger: { trigger: h, start: 'top 85%' },
        });
      });
    });

    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }, []);

  useEffect(() => {
    const refresh = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh);
    }

    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  return null;
}
