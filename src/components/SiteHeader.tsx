'use client';

import React, { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';
import { useStore } from '@/context/StoreContext';

const MOBILE_LINKS = [
  { href: '#lineup', label: 'Bite Suits', idx: '01' },
  { href: '#catalog', label: 'Shop Gear', idx: '02' },
  { href: '#loadout', label: 'Kits', idx: '03' },
  { href: '#custom', label: 'Custom Shop', idx: '04' },
  { href: '#contact', label: 'Contact', idx: '05' },
];

export function SiteHeader() {
  const {
    cartCount,
    cartBumpCount,
    openCart,
    isMobileMenuOpen,
    openMobileMenu,
    closeMobileMenu,
    searchQuery,
    setSearchQuery,
  } = useStore();

  const searchInputRef = useRef<HTMLInputElement>(null);
  const cartCountRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hasMountedMenu = useRef(false);

  // Keyboard shortcut: Cmd+K / Ctrl+K focuses search input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Cart badge bump animation
  useGSAP(() => {
    if (cartBumpCount === 0 || !cartCountRef.current) return;
    gsap.fromTo(
      cartCountRef.current,
      { scale: 1.8, backgroundColor: '#ECE9E2' },
      { scale: 1, backgroundColor: '#E0531F', duration: 0.4, ease: 'back.out(3)' },
    );
  }, [cartBumpCount]);

  // Mobile menu initial state & open/close animation
  useGSAP(() => {
    const menu = mobileMenuRef.current;
    if (!menu) return;

    if (!hasMountedMenu.current) {
      hasMountedMenu.current = true;
      gsap.set(menu, { yPercent: -100, y: 0 });
      return;
    }

    if (isMobileMenuOpen) {
      gsap.to(menu, { yPercent: 0, duration: 0.45, ease: 'expo.out' });
    } else {
      gsap.to(menu, { yPercent: -100, duration: 0.3, ease: 'power3.in' });
    }
  }, [isMobileMenuOpen]);

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      document.getElementById('loadout')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="site wrap">
        <a href="#top" className="logo" aria-label="Kurt USA home">
          <span className="logo-mark">K</span>
          <span className="logo-word">
            KURT USA<small>K9 PROTECTION · MFG.</small>
          </span>
        </a>
        <nav className="primary" aria-label="Primary">
          <a href="#lineup">Bite Suits</a>
          <a href="#catalog">Shop Gear</a>
          <a href="#loadout">Kits</a>
          <a href="#custom">Custom Shop</a>
        </nav>
        <label className="search">
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search sleeves, suits, tugs…"
            aria-label="Search products"
          />
          <span>⌘K</span>
        </label>
        <button
          className="menu-btn"
          id="menu-open"
          aria-label="Open menu"
          onClick={openMobileMenu}
        >
          ☰
        </button>
        <button
          className="cart-btn"
          id="cart-open"
          aria-label="Open cart"
          onClick={openCart}
        >
          CART{' '}
          <b ref={cartCountRef} id="cart-count">
            {cartCount}
          </b>
        </button>
      </header>

      <div
        ref={mobileMenuRef}
        id="mobile-menu"
        aria-hidden={!isMobileMenuOpen}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
          }}
        >
          <span className="label">MENU</span>
          <button className="btn btn-sm" id="menu-close" onClick={closeMobileMenu}>
            CLOSE ✕
          </button>
        </div>
        {MOBILE_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMobileMenu}>
            {link.label} <span>{link.idx}</span>
          </a>
        ))}
      </div>
    </>
  );
}
