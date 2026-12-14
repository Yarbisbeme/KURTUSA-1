'use client';

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap, Flip } from '@/lib/gsap';
import { CatalogItem, Discipline, DISCIPLINES, ITEMS, formatMoney } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { PhotoFrame } from '@/components/PhotoFrame';

export function LoadoutBuilder() {
  const { addToCart, openCart, showToast, searchQuery } = useStore();
  const [disc, setDisc] = useState<Discipline>('ALL');
  const [inKit, setInKit] = useState<Set<string>>(() => new Set());
  const gridRef = useRef<HTMLDivElement>(null);
  const totalRef = useRef<HTMLElement>(null);
  const animTotalRef = useRef({ v: 0 });
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const matchesFilter = (it: CatalogItem, currentDisc: Discipline, query: string) => {
    const matchesDisc = currentDisc === 'ALL' || it.tags.includes(currentDisc);
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return matchesDisc;
    const matchesQuery =
      it.name.toLowerCase().includes(trimmed) ||
      it.tags.some((tag) => tag.toLowerCase().includes(trimmed));
    return matchesDisc && matchesQuery;
  };

  const visibleItems = useMemo(
    () => ITEMS.filter((it) => matchesFilter(it, disc, searchQuery)),
    [disc, searchQuery],
  );

  const selectedVisible = useMemo(
    () => visibleItems.filter((it) => inKit.has(it.id)),
    [visibleItems, inKit],
  );

  const targetTotal = useMemo(
    () => selectedVisible.reduce((sum, it) => sum + it.price, 0),
    [selectedVisible],
  );

  // Animate kit total counter smoothly
  useEffect(() => {
    const el = totalRef.current;
    if (!el) return;
    const tween = gsap.to(animTotalRef.current, {
      v: targetTotal,
      duration: 0.5,
      ease: 'power3.out',
      onUpdate: () => {
        if (totalRef.current) {
          totalRef.current.textContent = formatMoney(Math.round(animTotalRef.current.v));
        }
      },
    });
    return () => {
      tween.kill();
    };
  }, [targetTotal]);

  // Run GSAP Flip transition after discipline DOM class toggle
  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state) return;
    flipStateRef.current = null;

    Flip.from(state, {
      duration: 0.6,
      ease: 'expo.out',
      stagger: 0.025,
      absolute: true,
      onEnter: (els) =>
        gsap.fromTo(els, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power4.out' }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.92, duration: 0.2 }),
    });
  }, [disc, searchQuery]);

  const handleSelectDiscipline = (nextDisc: Discipline) => {
    if (gridRef.current) {
      const cards = gsap.utils.toArray<HTMLElement>('.card', gridRef.current);
      flipStateRef.current = Flip.getState(cards);
    }

    setDisc(nextDisc);
    const nextKit = new Set<string>();
    if (nextDisc !== 'ALL') {
      ITEMS.forEach((it) => {
        if (it.kit.includes(nextDisc)) {
          nextKit.add(it.id);
        }
      });
    }
    setInKit(nextKit);
  };

  const toggleKitItem = (id: string, checked: boolean) => {
    setInKit((prev) => {
      const next = new Set(prev);
      if (checked) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  };

  const handleAddKitToCart = () => {
    if (!selectedVisible.length) {
      showToast('PICK A DISCIPLINE OR TICK ITEMS FIRST');
      return;
    }
    selectedVisible.forEach((it) =>
      addToCart({ id: it.id, name: it.name, price: it.price, img: it.img }),
    );
    openCart();
  };

  return (
    <section id="loadout">
      <div className="sec-head wrap">
        <div>
          <div className="eyebrow label">Kit builder</div>
          <h2 className="d-lg">
            Build your
            <br />
            field kit
          </h2>
        </div>
        <p className="lede">
          Choose your discipline. We pre-select a starter kit — untick what you already own and
          add the rest in one go.
        </p>
      </div>

      <div className="filters wrap" id="filters" role="group" aria-label="Filter by discipline">
        {DISCIPLINES.map((d) => (
          <button
            key={d}
            className="chip"
            aria-pressed={disc === d}
            onClick={() => handleSelectDiscipline(d)}
          >
            {d === 'ALL' ? 'All gear' : d}
          </button>
        ))}
      </div>

      <div className="kitbar mono">
        <div className="stats">
          <span>
            DISCIPLINE: <strong id="k-disc">{disc}</strong>
          </span>
          <span>
            IN KIT: <strong id="k-count">{selectedVisible.length} ITEMS</strong>
          </span>
          <span>
            KIT TOTAL:{' '}
            <strong id="k-total" ref={totalRef}>
              $0
            </strong>
          </span>
        </div>
        <button
          className="btn btn-sm btn-signal"
          id="add-kit"
          style={{ boxShadow: '3px 3px 0 #ECE9E2' }}
          onClick={handleAddKitToCart}
        >
          ADD KIT TO CART
        </button>
      </div>

      <div className="grid" id="grid" ref={gridRef}>
        {ITEMS.map((it) => {
          const isVisible = matchesFilter(it, disc, searchQuery);
          return (
            <article key={it.id} className={`card${isVisible ? '' : ' hidden'}`} data-id={it.id}>
              <PhotoFrame file={it.img} shot={`SHOT: ${it.name}`} contain />
              <div className="body">
                <h3>{it.name}</h3>
                <div className="tags">{it.tags.join(' · ')}</div>
                <div className="foot">
                  <span className="price">
                    {it.from ? 'from ' : ''}
                    {formatMoney(it.price)}
                  </span>
                  <label className="kit-toggle">
                    KIT{' '}
                    <input
                      type="checkbox"
                      checked={inKit.has(it.id)}
                      onChange={(e) => toggleKitItem(it.id, e.target.checked)}
                    />
                  </label>
                </div>
                <button
                  className="btn btn-sm add-one"
                  style={{ width: '100%' }}
                  onClick={() => {
                    addToCart({ id: it.id, name: it.name, price: it.price, img: it.img });
                    showToast(`ADDED · ${it.name.toUpperCase()}`);
                  }}
                >
                  + Add
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
