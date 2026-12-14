'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';
import { formatMoney } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { PhotoFrame } from '@/components/PhotoFrame';

export function CartDrawer() {
  const { cart, cartCount, subtotal, isCartOpen, closeCart, updateQty, showToast } = useStore();
  const backdropRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const hasMountedRef = useRef(false);

  useGSAP(() => {
    const backdrop = backdropRef.current;
    const drawer = drawerRef.current;
    if (!backdrop || !drawer) return;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      gsap.set(backdrop, { autoAlpha: 0 });
      gsap.set(drawer, { x: '100%' });
      return;
    }

    if (isCartOpen) {
      gsap.to(backdrop, { autoAlpha: 1, duration: 0.25 });
      gsap.to(drawer, { x: 0, duration: 0.45, ease: 'expo.out' });
    } else {
      gsap.to(drawer, { x: '100%', duration: 0.3, ease: 'power3.in' });
      gsap.to(backdrop, { autoAlpha: 0, duration: 0.25 });
    }
  }, [isCartOpen]);

  return (
    <>
      <div id="backdrop" ref={backdropRef} onClick={closeCart} />
      <aside id="drawer" ref={drawerRef} className="is-dark" aria-label="Cart">
        <header>
          <span className="label">
            YOUR CART (<span id="d-count">{cartCount}</span>)
          </span>
          <button className="btn btn-sm" id="cart-close" onClick={closeCart}>
            CLOSE ✕
          </button>
        </header>

        <div id="cart-items">
          {cart.length === 0 ? (
            <p className="muted" style={{ padding: '2.5rem 0' }}>
              Your cart is empty. Start with a suit or a kit.
            </p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="c-item">
                <PhotoFrame file={item.img} shot={`SHOT: ${item.name}`} contain />
                <div>
                  <div style={{ fontWeight: 700, lineHeight: 1.25 }}>{item.name}</div>
                  <div className="qty">
                    <button
                      aria-label="Decrease"
                      onClick={() => updateQty(item.id, -1)}
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      aria-label="Increase"
                      onClick={() => updateQty(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <b className="mono">{formatMoney(item.price * item.qty)}</b>
              </div>
            ))
          )}
        </div>

        <footer>
          <div style={{ display: 'flex', justifyContent: 'space-between' }} className="mono">
            <span className="muted">SUBTOTAL</span>
            <b id="subtotal">{formatMoney(subtotal)}</b>
          </div>
          <p className="mono muted" style={{ fontSize: '.7rem' }}>
            Shipping &amp; taxes calculated at checkout.
          </p>
          <button
            className="btn btn-signal"
            id="checkout"
            onClick={() =>
              showToast(
                cart.length ? 'DEMO · CHECKOUT NOT CONNECTED' : 'YOUR CART IS EMPTY',
              )
            }
          >
            CHECKOUT →
          </button>
        </footer>
      </aside>
    </>
  );
}
