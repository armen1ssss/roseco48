'use client';

import { useEffect, useState } from 'react';

export type CartItem = { id: string; name: string; detail?: string };
const KEY = 'roseco-cart-v1';
const EVENT = 'roseco-cart-change';
let memory: CartItem[] = [];

function read(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) return memory;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is CartItem => x && typeof x.id === 'string' && x.id.startsWith('price:') && typeof x.name === 'string' && (x.detail === undefined || typeof x.detail === 'string'));
  } catch { return memory; }
}
function save(items: CartItem[]) {
  memory = items;
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* retain in memory */ }
  window.dispatchEvent(new Event(EVENT));
}
export function addToCart(item: CartItem) {
  if (!item.id.startsWith('price:')) return;
  const items = read();
  if (!items.some((entry) => entry.id === item.id)) save([...items, item]);
}
export function removeFromCart(id: string) { save(read().filter((item) => item.id !== id)); }
export function clearCart() { save([]); }
export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    const update = () => setItems(read());
    update();
    window.addEventListener(EVENT, update);
    window.addEventListener('storage', update);
    return () => { window.removeEventListener(EVENT, update); window.removeEventListener('storage', update); };
  }, []);
  return items;
}
