'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';
import { useStore } from '@/context/StoreContext';

export function Toast() {
  const { toastState } = useStore();
  const toastRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = toastRef.current;
    if (!el || !toastState) return;

    gsap.killTweensOf(el);
    gsap
      .timeline()
      .fromTo(
        el,
        { opacity: 0, y: 20, xPercent: -50, x: 0 },
        { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.25, ease: 'power4.out' },
      )
      .to(el, { opacity: 0, y: 20, duration: 0.3, delay: 2 });
  }, [toastState]);

  return (
    <div id="toast" ref={toastRef} role="status">
      {toastState?.message ?? ''}
    </div>
  );
}
