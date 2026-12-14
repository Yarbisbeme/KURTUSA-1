'use client';

import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  img: string;
  qty: number;
}

export interface AddToCartInput {
  id: string;
  name: string;
  price: number;
  img?: string;
}

interface ToastState {
  message: string;
  id: number;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  isCartOpen: boolean;
  isMobileMenuOpen: boolean;
  toastState: ToastState | null;
  cartBumpCount: number;
  searchQuery: string;
  addToCart: (item: AddToCartInput) => void;
  updateQty: (id: string, delta: number) => void;
  openCart: () => void;
  closeCart: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  showToast: (message: string) => void;
  setSearchQuery: (query: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toastState, setToastState] = useState<ToastState | null>(null);
  const [cartBumpCount, setCartBumpCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const toastSeq = useRef(0);

  const addToCart = useCallback((item: AddToCartInput) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, img: item.img ?? '', qty: 1 }];
    });
    setCartBumpCount((c) => c + 1);
  }, []);

  const updateQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0),
    );
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const openMobileMenu = useCallback(() => setIsMobileMenuOpen(true), []);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  const showToast = useCallback((message: string) => {
    toastSeq.current += 1;
    setToastState({ message, id: toastSeq.current });
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((sum, i) => sum + i.price * i.qty, 0), [cart]);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      cartCount,
      subtotal,
      isCartOpen,
      isMobileMenuOpen,
      toastState,
      cartBumpCount,
      searchQuery,
      addToCart,
      updateQty,
      openCart,
      closeCart,
      openMobileMenu,
      closeMobileMenu,
      showToast,
      setSearchQuery,
    }),
    [
      cart,
      cartCount,
      subtotal,
      isCartOpen,
      isMobileMenuOpen,
      toastState,
      cartBumpCount,
      searchQuery,
      addToCart,
      updateQty,
      openCart,
      closeCart,
      openMobileMenu,
      closeMobileMenu,
      showToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
