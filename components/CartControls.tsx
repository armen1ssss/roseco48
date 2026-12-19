'use client';
import Link from 'next/link';
import { addToCart, removeFromCart, useCart, type CartItem } from '@/lib/cart';

export function AddToCart({ item }: { item: CartItem }) {
  const items = useCart();
  const added = items.some((entry) => entry.id === item.id);
  return <button type="button" className={`cart-add${added ? ' cart-add--added' : ''}`} aria-pressed={added} onClick={() => added ? removeFromCart(item.id) : addToCart(item)}>{added ? '✓ Добавлено' : '+ В заявку'}</button>;
}
export function CartLink() {
  const items = useCart();
  return <Link className="cart-link" href="/zayavka" aria-label={`Заявка, выбрано позиций: ${items.length}`}>
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4h2l2.2 10h10.9l2-7H6"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></svg><span>Заявка</span><span className="cart-count" aria-hidden="true">{items.length}</span>
  </Link>;
}
